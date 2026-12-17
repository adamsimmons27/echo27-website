import { createFileRoute } from "@tanstack/react-router";
import { GtaStoryLanding } from "@/components/echo/GtaStoryLanding";
import { tagScripts } from "@/lib/tagScripts";

const URL = "https://echo-27.com/gta-business-marketing";
const TITLE = "Tell Your Story, Grow Your Business | Echo 27";
const DESCRIPTION =
  "We film your business, manage your social media and run advertising campaigns that bring you new customers. One day of filming each month, about an hour of your time. For businesses in the GTA.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Monthly marketing program for GTA businesses",
      serviceType: "Marketing agency",
      description: DESCRIPTION,
      provider: { "@id": "https://echo-27.com/#organization" },
      audience: { "@type": "BusinessAudience", audienceType: "Small and mid-sized businesses" },
      areaServed: { "@type": "Place", name: "Greater Toronto Area" },
      url: URL,
    },
  ],
};

export const Route = createFileRoute("/gta-business-marketing")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }, ...tagScripts],
  }),
  component: GtaStoryLanding,
});
