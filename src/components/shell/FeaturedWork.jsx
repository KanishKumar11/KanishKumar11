import { featuredWork } from "@/data/site";
import { Tech, TextLink } from "./ui";

export default function FeaturedWork() {
  return (
    <div className="border-t border-ide-line">
      {featuredWork.map((w) => (
        <article key={w.name} className="grid grid-cols-[220px_1fr] gap-8 border-b border-ide-line py-8 lg:grid-cols-1 lg:gap-3">
          <div>
            <h3 className="text-xl font-bold text-white">{w.name}</h3>
            <p className="mt-1 text-sm text-ide-muted">{w.kind}, {w.year}</p>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-white md:text-base">{w.summary}</p>
            <p className="mb-4 mt-2 leading-relaxed">{w.detail}</p>
            <Tech items={w.stack} />
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <TextLink href={w.caseStudy}>{w.name} case study on Zlaark</TextLink>
              <TextLink href={w.live}>Visit {w.live.replace("https://", "")}</TextLink>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
