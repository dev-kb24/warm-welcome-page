import { Brackets } from "@/components/site";
import proHero from "@/assets/cat-pro.jpg";

export function Hero() {
  return (
    <section className="mx-auto px-6 xl:max-w-site xl:px-0 md:mt-145">
      <div className="mx-auto xl:max-w-[1050px]">
        <Brackets>
          <div className="relative overflow-hidden border-50 border-sand/60">
            <img
              src={proHero}
              alt="Bureau professionnel aux tons chauds aménagé par MS Reflect"
              className="h-80 w-full object-cover md:h-[var(--height-432)]"
            />
            <span className="pointer-events-none absolute inset-0 bg-sand/70" />
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <h1 className="ms-type-h1 leading-snug tracking-tight text-primary-foreground drop-shadow-[0_1px_6px_oklch(0_0_0/45%)]">
                <span className="block">Des lieux conçus</span>
                <span className="block">pour allier fonctionnalité</span>
                <span className="block">et attractivité.</span>
              </h1>
            </div>
          </div>
        </Brackets>
      </div>
    </section>
  );
}
