import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/professionnels/hero";
import { Presentation } from "@/components/professionnels/presentation";
import { Travaux } from "@/components/professionnels/travaux";

export const Route = createFileRoute("/professionnels")({
  head: () => ({
    meta: [
      { title: "Professionnels — MS Reflect, aménagement de commerces et bureaux" },
      {
        name: "description",
        content:
          "Aménagement de commerces et bureaux : des lieux conçus pour allier fonctionnalité et attractivité. MS Reflect conçoit des environnements professionnels alignés avec votre marque.",
      },
      { property: "og:title", content: "Professionnels — MS Reflect" },
      {
        property: "og:description",
        content:
          "Des lieux conçus pour allier fonctionnalité et attractivité : expérience client, image de marque, productivité des équipes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Professionnels,
});

function Professionnels() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <Header active="/professionnels" />

      <Hero />
      <Presentation />
      <Travaux />

      <Footer />
    </div>
  );
}
