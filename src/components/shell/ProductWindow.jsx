"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { featuredWork } from "@/data/site";

const tall = (work) => work.image.replace(".webp", "-tall.webp");

// Scrolls through each product's real site, then moves on to the next one
export default function ProductWindow() {
  // The last two showings, so a new product can fade in over the old one
  const [shown, setShown] = useState([{ index: 0, id: 0 }]);
  const [paused, setPaused] = useState(false);
  const current = shown[shown.length - 1];
  const work = featuredWork[current.index];

  const open = (index) => setShown((s) => {
    const last = s[s.length - 1];
    return [last, { index, id: last.id + 1 }];
  });

  useEffect(() => {
    new window.Image().src = tall(featuredWork[(current.index + 1) % featuredWork.length]);
  }, [current.index]);

  return (
    <section aria-label="Products I've led" className={`product-window island overflow-hidden ${paused ? "is-paused" : ""}`}>
      <div className="flex items-center justify-between gap-3 border-b border-ide-line py-1.5 pl-4 pr-1.5">
        <a href={work.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-code text-[13px] text-ide-strong underline-offset-4 hover:underline">
          {work.live.replace("https://", "")} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <button
          type="button"
          aria-label={paused ? "Play the product tour" : "Pause the product tour"}
          onClick={() => setPaused(!paused)}
          className="tour-toggle rounded-lg p-2 text-ide-muted hover:bg-ide-hover hover:text-ide-strong md:p-3"
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-ide-bg">
        {shown.map(({ index, id }) => (
          <div key={id} className={`absolute inset-0 ${id ? "tour-fade" : ""}`}>
            <Image
              src={tall(featuredWork[index])}
              alt={id === current.id ? `${featuredWork[index].name} website` : ""}
              width={960}
              height={2016}
              unoptimized
              priority={id === 0}
              onAnimationEnd={() => { if (id === current.id) open((index + 1) % featuredWork.length); }}
              className={`tour-pan h-auto w-full max-w-none ${id === current.id ? "" : "tour-hold"}`}
            />
          </div>
        ))}
      </div>

      <div className="flex border-y border-ide-line">
        {featuredWork.map((w, i) => {
          const on = i === current.index;
          return (
            <button
              key={w.name}
              type="button"
              aria-pressed={on}
              onClick={() => open(i)}
              className={`relative flex-auto whitespace-nowrap px-2 py-2.5 text-[13px] font-medium xs:text-xs ${on ? "text-ide-strong" : "text-ide-muted hover:bg-ide-hover hover:text-ide-strong"}`}
            >
              {w.name}
              {on && <span key={current.id} aria-hidden="true" className="tour-progress absolute inset-x-0 -bottom-px h-0.5 bg-ide-accent" />}
            </button>
          );
        })}
      </div>
      <p className="min-h-[5rem] px-4 py-3.5 text-sm leading-relaxed">
        <span className="font-semibold text-ide-strong">{work.kind}.</span> {work.summary}
      </p>
    </section>
  );
}
