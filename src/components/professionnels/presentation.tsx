export function Presentation() {
  return (
    <section className="mx-auto px-6 xl:max-w-site xl:px-0">
      <div className="mx-auto text-center md:mt-145">
        <div className="mx-auto w-fit max-w-full">
          <p className="ms-type-intro text-center text-lg leading-relaxed">
            L'aménagement de votre commerce
          </p>
          <div className="flex text-left">
            <span className="ms-type-intro text-lg leading-relaxed">ou&nbsp;</span>
            <div>
              <p className="ms-type-intro text-lg leading-relaxed">
                de vos bureaux influence directement :
              </p>
              <div className="ms-type-secondary space-y-2 leading-relaxed text-ink-soft md:mt-2">
                <p>· l'expérience client</p>
                <p>· la perception de votre marque</p>
                <p>· la productivité des équipes</p>
              </div>
            </div>
          </div>
        </div>
        <p className="ms-type-body italic leading-relaxed text-sand md:mt-55">
          Je conçois des environnements professionnels alignés avec votre positionnement,
          vos usages et vos objectifs.
        </p>
        <a
          href="/#contact"
          className="ms-type-button inline-block max-w-full border bg-background px-35 py-3 text-center font-bold tracking-wide text-ink transition-colors hover:bg-clay hover:text-primary-foreground md:mt-145"
        >
          Échanger sur votre projet
        </a>
      </div>
    </section>
  );
}
