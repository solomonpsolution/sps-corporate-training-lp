import type { Plugin } from "vite";

/**
 * Older phones (iPhones before iOS 16.4, old Samsung and Android browsers) must be able to
 * open every page. Vite's default output needs iOS 16.4, and on older iPhones the visitor
 * only saw "This Page Didn't Load".
 */
export const OLD_PHONE_TARGETS = ["es2020", "safari14", "ios14", "chrome87", "firefox78", "edge88"];

/**
 * Takes the rules out of their "@layer" blocks. Browsers before iOS 15.4 and Chrome 99 skip
 * everything inside "@layer", so the page had no design there. The order of the rules stays
 * the same (theme, base, utilities), so newer browsers show the same page.
 */
export function unwrapLayers(css: string): string {
  const open: boolean[] = []; // for every open "{": is it an @layer block?
  let out = "";
  for (let i = 0; i < css.length; i++) {
    const c = css[i]!;
    if (c === "\\") {
      out += css.slice(i, i + 2);
      i++;
    } else if (c === '"' || c === "'") {
      let end = i + 1;
      while (end < css.length && css[end] !== c) end += css[end] === "\\" ? 2 : 1;
      out += css.slice(i, end + 1);
      i = end;
    } else if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end < 0 ? css.length : end + 1;
    } else if (c === "@" && /^@layer[\s{]/.test(css.slice(i, i + 7))) {
      while (i < css.length && css[i] !== "{" && css[i] !== ";") i++;
      if (css[i] === "{") open.push(true);
    } else if (c === "{") {
      open.push(false);
      out += c;
    } else if (c === "}") {
      if (!open.pop()) out += c;
    } else out += c;
  }
  return out;
}

export function oldPhoneCss(): Plugin {
  return {
    name: "sps-old-phone-css",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === "asset" && file.fileName.endsWith(".css"))
          file.source = unwrapLayers(
            typeof file.source === "string" ? file.source : new TextDecoder().decode(file.source),
          );
      }
    },
  };
}
