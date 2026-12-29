import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { engineering, featuredWork } from "@/data/site";
import { Tech, TextLink } from "./ui";

// Steps left to right on wide screens, top to bottom on phones. "*" marks the step that solves the problem.
export function Flow({ steps }) {
  return (
    <ol className="flex items-center gap-2 rounded-2xl border border-ide-line bg-ide-card p-6 md:flex-col md:p-5">
      {steps.map((entries, i) => (
        <Fragment key={entries[0]}>
          {i > 0 && (
            <li aria-hidden="true" className="shrink-0 text-ide-muted">
              <ArrowRight size={16} className="md:hidden" />
              <ArrowDown size={16} className="hidden md:block" />
            </li>
          )}
          <li className="min-w-0 flex-1 space-y-2 md:w-full">
            {entries.map((entry) => {
              const key = entry.startsWith("*");
              return (
                <span key={entry} className={`flex min-h-[3.25rem] items-center justify-center rounded-lg px-2 py-2 text-center text-sm font-medium leading-tight md:min-h-0 md:py-3 ${key ? "bg-ide-button text-ide-onAccent" : "border border-ide-line bg-ide-bg text-ide-strong"}`}>
                  {entry.replace("*", "")}
                </span>
              );
            })}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

export default function Engineering() {
  return (
    <div className="space-y-20 md:space-y-16">
      {engineering.map((item) => {
        const work = featuredWork.find((w) => w.name === item.product);
        return (
          <article key={item.product}>
            <p className="text-ide-muted"><span className="font-semibold text-ide-accent">{work.name}</span>, {work.kind}</p>
            <h3 className="mt-2 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ide-strong md:text-2xl">{item.title}</h3>
            <div className="mb-8 mt-5 grid grid-cols-2 gap-10 leading-relaxed lg:grid-cols-1 lg:gap-4 md:mb-6">
              <p>{item.problem}</p>
              <p className="text-ide-strong">{item.answer}</p>
            </div>
            <Flow steps={item.flow} />
            <div className="mt-5 flex items-start justify-between gap-8 lg:flex-col lg:gap-4">
              <div>
                <p className="mb-1 text-sm text-ide-text">{item.scale}</p>
                <Tech items={work.stack} />
              </div>
              <p className="flex shrink-0 gap-6 text-sm font-medium">
                <TextLink href={`/projects/${work.slug}`}>How {work.name} was built</TextLink>
                <TextLink href={work.live}>{work.live.replace("https://", "")}</TextLink>
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
