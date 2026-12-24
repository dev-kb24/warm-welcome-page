type OfferProps = {
  title: string;
  intro: string;
  points: string[];
  ideal: string;
};

export function Offer({ title, intro, points, ideal }: OfferProps) {
  return (
    <div>
      <h4 className="text-xl font-bold text-steel md:text-3xl">{title}</h4>
      <p className="ms-type-body mt-4 text-base leading-relaxed text-steel md:text-xl">{intro}</p>
      <ul className="ms-type-body mt-3 text-base leading-relaxed text-ink-soft md:text-xl">
        {points.map((p) => (
          <li key={p}>· {p}</li>
        ))}
      </ul>
      <p className="ms-type-secondary mt-5 text-base leading-relaxed text-steel md:text-xl">Idéal pour : {ideal}</p>
      <a href="#" className="ms-type-secondary mt-4 inline-block text-base font-bold text-ink decoration-1 underline-offset-4 hover:text-clay md:text-xl">
        ⤷ Sur devis
      </a>
    </div>
  );
}
