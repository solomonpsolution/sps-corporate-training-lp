import { tc } from "@/lib/titleCase";
import { createFileRoute } from "@tanstack/react-router";
import { DownloadButton, SimpleShell, WhatsAppButton, useThankYouEvent } from "@/components/sps/Shared";
import { noindexMeta } from "@/lib/sps";

export const Route = createFileRoute("/thankyou")({
  head: () => ({
    meta: [
      { title: "Thank you | Solomon People Solutions" },
      { name: "description", content: "Your training proposal request has been received." },
      { property: "og:title", content: "Thank you | Solomon People Solutions" },
      { property: "og:description", content: "Your training proposal request has been received." },
      ...noindexMeta,
    ],
  }),
  component: ThankYou,
});

function ThankYou() {
  const { download } = useThankYouEvent();
  return (
    <SimpleShell>
      <h1 className="mt-10 font-display text-3xl leading-tight md:text-4xl">{tc(download ? "Thank you, your course catalogue is ready." : "Thank you, our team will reply within minutes during working hours.")}</h1>
      {download && (
        <div className="mt-8">
          <DownloadButton href={download} label="Download the course catalogue" />
          <p className="mt-4 text-muted-foreground">Our team will also contact you to plan training for your team.</p>
        </div>
      )}
      <div className="mt-8"><WhatsAppButton /></div>
    </SimpleShell>
  );
}
