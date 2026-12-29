import Image from "next/image";
import { featuredWork } from "@/data/site";
import { Tech, TextLink } from "./ui";

// Each product sits in its own landscape
const SCENES = ["dusk", "dawn", "monsoon", "aurora"];

export default function FeaturedWork() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-1 md:gap-y-12">
      {featuredWork.map((w, i) => (
        <article key={w.name} className="group">
          <a href={w.live} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${w.name}`} style={{ backgroundImage: `url(/scenes/${SCENES[i % SCENES.length]}-card.webp)` }} className="block overflow-hidden rounded-2xl bg-cover bg-center px-8 pt-10 md:px-5 md:pt-7">
            <Image
              src={w.image}
              alt={`${w.name} homepage`}
              width={1200}
              height={750}
              sizes="(max-width: 767px) 90vw, 480px"
              className="translate-y-2 rounded-t-lg shadow-2xl transition-transform duration-300 ease-out group-hover:translate-y-0"
            />
          </a>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-xl font-bold text-ide-strong">{w.name}</h3>
            <p className="text-sm text-ide-muted">{w.kind}, {w.year}</p>
          </div>
          <p className="mt-2 leading-relaxed text-ide-strong">{w.summary}</p>
          <p className="mb-3 mt-2 leading-relaxed">{w.detail}</p>
          <Tech items={w.stack} />
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <TextLink href={w.caseStudy}>{w.name} case study</TextLink>
            <TextLink href={w.live}>{w.live.replace("https://", "")}</TextLink>
          </p>
        </article>
      ))}
    </div>
  );
}
