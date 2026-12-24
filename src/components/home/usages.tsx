import { CategoryCard } from "@/components/home/category-card";
import catPro from "@/assets/cat-pro.jpg";
import catPart from "@/assets/cat-part.jpg";

export function Usages() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center md:pt-145 md:pb-145 xl:max-w-site xl:px-0">
      <h2 className="ms-type-h2 text-xl tracking-tight md:text-4xl">Des espaces pensés pour chaque usage</h2>

      <div className="grid w-full gap-14 sm:grid-cols-2 sm:gap-16 md:mt-145">
        <CategoryCard
          id="professionnels"
          src={catPro}
          label="PROFESSIONNELS"
          alt="Bureau professionnel aménagé"
          href="/professionnels"
        />
        <CategoryCard
          id="particuliers"
          src={catPart}
          label="PARTICULIERS"
          alt="Salon particulier aménagé"
          href="/particuliers"
        />
      </div>
    </section>
  );
}
