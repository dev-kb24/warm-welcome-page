import portrait from "@/assets/ms-portrait.jpg";

export function About() {
  return (
    <section id="a-propos" className="mx-auto max-w-5xl px-6 pb-24 md:pb-145 xl:max-w-site xl:px-0">
      <div className="flex items-center gap-6">
        <h2 className="ms-type-h2 shrink-0 text-xl text-sand md:text-3xl">À propos</h2>
        <span className="h-px flex-1 bg-border" />
      </div>

      <h3 className="mt-14 text-lg tracking-tight md:mt-145 md:text-3xl">
        Une approche sensible et structurée du design d'espace.
      </h3>

      <div className="mt-10 flex flex-col gap-10 sm:flex-row md:mt-55 md:mb-145">
        <img
          src={portrait}
          alt="Portrait de Mathilde Staels, designer d'espace"
          loading="lazy"
          className="h-56 w-44 shrink-0 object-contain xl:h-[350px] xl:w-[310px] xl:mr-[80px]"
        />
        <div className="ms-type-body space-y-6 text-sm leading-relaxed text-ink-soft md:text-lg">
          <p>
            Designer d'espace et décoratrice d'intérieur, j'imagine et conçois des lieux où chaque
            détail est pensé avec précision.
          </p>
          <p className="text-sand">
            Mon approche repose sur une lecture fine des volumes, de la lumière et des usages,
            afin de structurer des espaces à la fois fonctionnels, esthétiques et durables.
          </p>
          <p className="text-sand">
            Formée au design d'espace, j'ai développé une vision qui allie rigueur architecturale
            et sensibilité. Chaque projet devient une recherche d'équilibre entre matière,
            circulation et perception.
          </p>
        </div>
      </div>
      <span className="mt-20 block h-px w-full bg-border" />
    </section>
  );
}
