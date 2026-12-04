import { createFileRoute } from "@tanstack/react-router";
import { PhysioChiroLanding } from "@/components/echo/PhysioChiroLanding";
import { tagScripts } from "@/lib/tagScripts";

const URL = "https://echo-27.com/physio-chiro-marketing";
const TITLE = "Patient Story Marketing for Physio and Chiro Clinics | Echo 27";
const DESCRIPTION =
  "Every month, one real patient tells their recovery story on camera at your clinic. Echo 27 turns it into ads and social that run while you treat. A monthly marketing program for physiotherapy and chiropractic clinics in the GTA.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Monthly marketing program for physiotherapy and chiropractic clinics",
      serviceType: "Marketing agency",
      description: DESCRIPTION,
      provider: { "@id": "https://echo-27.com/#organization" },
      audience: { "@type": "BusinessAudience", audienceType: "Physiotherapy and chiropractic clinics" },
      areaServed: { "@type": "Place", name: "Greater Toronto Area" },
      url: URL,
    },
  ],
};

export const Route = createFileRoute("/physio-chiro-marketing")({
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
  component: PhysioChiroLanding,
});
