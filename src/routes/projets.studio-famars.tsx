import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Brackets } from "@/components/site";
import studio from "@/assets/travaux-studio.jpg";
import studioDetail from "@/assets/travaux-studio-2.jpg";

export const Route = createFileRoute("/projets/studio-famars")({
  head: () => ({
    meta: [
      { title: "Studio Famars — rénovation & aménagement | MS Reflect" },
      {
        name: "description",
        content:
          "Studio à Famars : un espace standard transformé en un lieu fonctionnel, agréable et valorisé, pensé pour améliorer les usages et la qualité de vie.",
      },
      { property: "og:title", content: "Studio Famars — projet MS Reflect" },
      {
        property: "og:description",
        content:
          "Optimiser un studio pour en révéler tout le potentiel : une rénovation pensée pour fluidifier les usages et créer une véritable sensation d'espace.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudioFamars,
});

function StudioFamars() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <Header active="/particuliers" />

      <section className="mx-auto max-w-5xl px-6 pt-8 md:pt-145 xl:max-w-site xl:px-0">
        <div className="flex items-center gap-6">
          <h1 className="ms-type-h1 shrink-0 text-2xl text-ink-soft md:text-6xl">Studio Famars</h1>
          <span className="h-px flex-1 bg-border" />
        </div>

        <p className="ms-type-intro mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-steel md:mt-55 md:text-2xl">
          MS Reflect est intervenu sur ce studio à Famars avec un objectif clair : transformer un
          espace standard en un lieu fonctionnel, agréable et valorisé. Un projet pensé pour
          améliorer les usages tout en apportant une véritable qualité de vie.
        </p>

        <img
          src={studio}
          alt="Studio Famars rénové et aménagé"
          width={1376}
          height={1032}
          className="mx-auto mt-16 aspect-[4/3] w-full max-w-3xl object-cover md:mt-125 md:h-[var(--height-667)]"
        />

        <h2 className="ms-type-h2 mx-auto mt-16 max-w-4xl text-center text-3xl tracking-tight text-ink md:mt-125 md:text-6xl">
          Optimiser un studio pour en révéler tout le potentiel.
        </h2>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 md:py-125 xl:max-w-site xl:px-0">
        <div className="grid gap-12 sm:grid-cols-2 md:gap-40">
          <div className="space-y-10 text-base md:text-xl">
            <div>
              <h2 className="ms-type-h2 text-2xl font-bold md:text-4xl">L'intention</h2>
              <p className="ms-type-body mt-3 leading-relaxed text-ink-soft md:text-xl">
                Repenser entièrement la lecture de l'espace pour le rendre plus fluide, plus lumineux
                et mieux adapté au quotidien. L'enjeu était de créer une sensation d'espace dans une
                surface compacte, tout en conservant une organisation claire.
              </p>
            </div>

            <div>
              <h2 className="ms-type-h2 text-2xl font-bold md:text-4xl">Le parti pris</h2>
              <ul className="ms-type-body mt-3 space-y-3 leading-relaxed text-ink-soft md:text-xl">
                <li>· Désencombrer visuellement l'espace pour le rendre plus lisible.</li>
                <li>· Optimiser l'implantation du mobilier pour fluidifier la circulation.</li>
                <li>· Apporter plus de lumière et de légèreté dans l'ambiance.</li>
                <li>· Uniformiser les matières et les teintes pour créer une cohérence globale.</li>
              </ul>
            </div>

            <div>
              <h2 className="ms-type-h2 text-2xl font-bold md:text-4xl">Le résultat</h2>
              <p className="ms-type-body mt-3 leading-relaxed text-ink-soft md:text-xl">
                Le studio gagne en clarté, en fonctionnalité et en confort. Chaque zone est mieux
                définie, l'espace paraît plus grand et plus agréable à vivre. Une transformation
                simple en apparence, mais pensée dans les moindres détails.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            <Brackets variant="diagonal">
              <div className="ms-type-secondary space-y-4 px-8 py-8 text-base md:text-xl">
                <Fiche label="Type" value="Résidentiel" />
                <Fiche label="Mission" value="Rénovation & aménagement" />
                <Fiche label="Surface" value="Studio" />
                <Fiche label="Localisation" value="Famars" />
              </div>
            </Brackets>

            <img
              src={studioDetail}
              alt="Vue détaillée du studio Famars"
              width={4032}
              height={3024}
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24 text-center md:pb-145">
        <h2 className="ms-type-h2 text-3xl tracking-tight md:text-5xl">
          Vous souhaitez rénover ou optimiser votre intérieur ?
        </h2>
        <p className="ms-type-secondary mt-4 text-base leading-relaxed text-ink-soft md:text-xl">
          MS Reflect vous accompagne dans la transformation de vos espaces.
        </p>
        <a
          href="/#contact"
          className="ms-type-button mx-auto mt-10 block max-w-md border border-border bg-background py-3 text-base font-bold tracking-wide text-ink transition-colors hover:bg-clay hover:text-primary-foreground md:mt-125 md:text-xl"
        >
          Discuter de votre projet
        </a>
      </section>

      <Footer />
    </div>
  );
}

function Fiche({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="font-medium">{label} :</span>
      <br />
      <span className="text-ink-soft">{value}</span>
    </p>
  );
}
