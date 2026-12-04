import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  blurb: string;
  href?: string;
  image?: string;
  external?: boolean;
};

export function ProjectCard({ title, blurb, href, image, external }: ProjectCardProps) {
  const card = (
    <article className="group overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-[0_24px_80px_rgba(25,25,25,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(25,25,25,0.1)]">
      <div className="relative aspect-[16/11] overflow-hidden bg-[#ece8df]">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(min-width: 1024px) 33vw, 100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,0,0,0.05),_transparent_50%)]" />
        )}
      </div>
      <div className="space-y-3 p-6 md:p-7">
        <h3 className="font-serif text-2xl tracking-tight text-balance">{title}</h3>
        <p className="text-sm leading-7 text-black/68">{blurb}</p>
      </div>
    </article>
  );

  if (!href) return card;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="block">
        {card}
      </a>
    );
  }

  return (
    <Link href={href} className="block">
      {card}
    </Link>
  );
}
