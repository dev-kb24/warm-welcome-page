import { Link } from "@tanstack/react-router";

import { Brackets } from "@/components/site";

type CategoryCardProps = {
  id: string;
  src: string;
  label: string;
  alt: string;
  href: string;
};

export function CategoryCard({ id, src, label, alt, href }: CategoryCardProps) {
  const inner = (
    <Brackets>
      <div className="relative aspect-[1100/512] w-full overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          width={1100}
          height={512}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-overlay opacity-70 transition-opacity group-hover:opacity-50" />
        <span className="ms-type-body absolute inset-0 flex items-center justify-center tracking-[0.2em] text-primary-foreground">
          {label}
        </span>
      </div>
    </Brackets>
  );

  if (href.startsWith("/")) {
    return (
      <Link id={id} to={href} className="group block">
        {inner}
      </Link>
    );
  }
  return (
    <a id={id} href={href} className="group block">
      {inner}
    </a>
  );
}
