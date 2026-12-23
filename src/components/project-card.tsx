type ProjectCardProps = {
  src: string;
  alt: string;
  title: string;
  text: string;
  href?: string;
};

export function ProjectCard({ src, alt, title, text, href = "#" }: ProjectCardProps) {
  return (
    <div>
      <img src={src} alt={alt} loading="lazy" className="aspect-square w-full object-cover" />
      <h4 className="mt-4 text-xl font-bold text-steel md:text-3xl">{title}</h4>
      <p className="ms-type-body mt-3 text-base leading-relaxed text-ink-soft md:text-xl">{text}</p>
      <a href={href} className="ms-type-secondary mt-4 inline-block text-base font-bold text-ink decoration-1 underline-offset-4 hover:text-clay md:text-xl">
        ⤷ Voir le projet
      </a>
    </div>
  );
}
