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

      <div className="grid grid-cols-[1fr_250px] lg:grid-cols-1">
      <div className="relative aspect-[16/10] overflow-hidden bg-ide-bg">
        {shown.map(({ index, id }) => (
          <div key={id} className={`absolute inset-0 ${id ? "tour-fade" : ""}`}>
            <Image
              src={tall(featuredWork[index])}
              alt={id === current.id ? `${featuredWork[index].name} website` : ""}
              width={1280}
              height={2688}
              unoptimized
              priority={id === 0}
              onAnimationEnd={() => { if (id === current.id) open((index + 1) % featuredWork.length); }}
              className={`tour-pan h-auto w-full max-w-none ${id === current.id ? "" : "tour-hold"}`}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-rows-4 border-l border-ide-line lg:flex lg:border-l-0 lg:border-t">
        {featuredWork.map((w, i) => {
          const on = i === current.index;
          return (
            <button
              key={w.name}
              type="button"
              aria-pressed={on}
              onClick={() => open(i)}
              className={`relative flex flex-col justify-center border-b border-ide-line px-4 text-left last:border-b-0 lg:flex-auto lg:items-center lg:border-b-0 lg:px-2 lg:py-3 ${on ? "bg-ide-selected text-ide-strong" : "text-ide-muted hover:bg-ide-hover hover:text-ide-strong"}`}
            >
              <span className="whitespace-nowrap font-semibold xs:text-xs md:text-[13px]">{w.name}</span>
              <span className="mt-0.5 text-[13px] text-ide-muted lg:hidden">{w.kind}</span>
              {on && <span key={current.id} aria-hidden="true" className="tour-progress absolute inset-x-0 bottom-0 h-0.5 bg-ide-button" />}
            </button>
          );
        })}
      </div>
      </div>
    </section>
  );
}
