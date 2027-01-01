import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import {
  CERT_PHONE_LABEL,
  CERT_WHATSAPP_LABEL,
  COUNTED_KEY,
  COUNTED_MS,
  GOOGLE_ADS_ID,
  GOOGLE_ADS_PHONE_LABEL,
  GOOGLE_ADS_WHATSAPP_LABEL,
} from "./lib/sps";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await deferAppScript(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

/**
 * Speed: the page HTML is fully rendered on the server, so visitors can read it before
 * the app code (about 160 KB) arrives. On slow mobile connections that download used to
 * compete with the hero photo and text. Here the app code starts once the page has
 * loaded and painted (at most 1 s after load), or at once when the visitor first taps,
 * types or focuses a field.
 *
 * Until the app code is running (window.__spsReady, set in __root.tsx):
 * - a tap on a WhatsApp or phone link still sends its Google Ads conversion, with the
 *   same labels the app uses (pageLabels in lib/sps.ts), and only if this person was not
 *   counted as a lead in the last 30 days (same rule as countLead in lib/sps.ts);
 * - a form submit is held back, so the form never posts its fields in the address bar.
 */
async function deferAppScript(response: Response): Promise<Response> {
  if (
    response.status !== 200 ||
    !(response.headers.get("content-type") ?? "").includes("text/html")
  )
    return response;
  const html = await response.text();
  const entry = html.match(/<script type="module" async="" src="([^"]+)"><\/script>/);
  if (!entry) return new Response(html, response);
  const out = html
    .replace(/<link rel="modulepreload"[^>]*>/g, "")
    .replace(entry[0], `<script>${earlyScript(entry[1] ?? "")}</script>`);
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(out, { status: response.status, statusText: response.statusText, headers });
}

export function earlyScript(src: string): string {
  const labels = JSON.stringify({
    corporate: { whatsapp: GOOGLE_ADS_WHATSAPP_LABEL, phone: GOOGLE_ADS_PHONE_LABEL },
    courses: { whatsapp: CERT_WHATSAPP_LABEL, phone: CERT_PHONE_LABEL },
  });
  return `(function(){var w=window,d=document,started=0;
function start(){if(started)return;started=1;var s=d.createElement("script");s.type="module";s.src=${JSON.stringify(src)};d.head.appendChild(s);}
function fresh(){try{var k="${COUNTED_KEY}",n=Date.now(),s=JSON.parse(localStorage.getItem(k)||"{}")||{};if(n-(Number(s.request)||0)<${COUNTED_MS}||n-(Number(s.contact)||0)<${COUNTED_MS})return false;s.contact=n;localStorage.setItem(k,JSON.stringify(s));}catch(x){}return true;}
function later(){requestAnimationFrame(function(){setTimeout(start,0);});setTimeout(start,1000);}
if(d.readyState==="complete")later();else w.addEventListener("load",later,{once:true});
["pointerdown","touchstart","keydown","focusin"].forEach(function(t){w.addEventListener(t,start,{once:true,passive:true,capture:true});});
w.addEventListener("click",function(e){if(w.__spsReady)return;var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";var kind=h.indexOf("https://wa.me/")===0?"whatsapp":h.indexOf("tel:")===0?"phone":"";if(!kind)return;
var L=${labels}[w.location.pathname.indexOf("/courses")>=0?"courses":"corporate"];w.dataLayer=w.dataLayer||[];w.dataLayer.push({event:kind+"_click"});if(w.gtag&&fresh())w.gtag("event","conversion",{send_to:"${GOOGLE_ADS_ID}/"+L[kind]});},true);
w.addEventListener("submit",function(e){if(!w.__spsReady){e.preventDefault();start();}},true);})();`;
}
