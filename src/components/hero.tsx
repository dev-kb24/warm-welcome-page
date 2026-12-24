import { Brackets } from "@/components/site";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 xl:max-w-none xl:px-0">
      <div className="relative overflow-hidden">
        <img
          src={heroBg}
          alt="Croquis d'architecture sur papier"
          width={1920}
          className="w-full object-cover"
        />
        <span className="pointer-events-none absolute inset-0 bg-sand/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <Brackets>
            <div className="bg-background/70 px-10 py-6 backdrop-blur-[2px] xl:w-[830px] md:mt-55">
              <h1 className="ms-type-h1 leading-tight tracking-tight">
                <span className="block font-light text-ink">Des espaces pensés</span>
                <span className="block text-sand">pour vous ressembler</span>
              </h1>
            </div>
          </Brackets>
          <p className="ms-type-intro md:mt-55 max-w-xl text-sm leading-relaxed text-ink-soft xl:w-[830px] xl:max-w-none">
            Designer d'espace &amp; Décoratrice d'intérieur
            <br />
            Je conçois des lieux harmonieux, fonctionnels et uniques,
            <br />
            pensés pour révéler tout leur potentiel
          </p>
        </div>
      </div>

      <div className="flex justify-center md:mt-55">
        <a
          href="#contact"
          className="ms-type-button w-full max-w-md border bg-background py-3 text-center tracking-wide text-ink transition-colors hover:bg-clay hover:text-primary-foreground xl:max-w-[760px]"
        >
          <b>Discutons de votre projet</b>
        </a>
      </div>
    </section>
  );
}
