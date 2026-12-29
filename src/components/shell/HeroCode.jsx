import Image from "next/image";

const K = ({ children }) => <span className="text-ide-pink">{children}</span>;
const P = ({ children }) => <span className="text-ide-sky">{children}</span>;
const S = ({ children }) => <span className="text-ide-mint">&quot;{children}&quot;</span>;
const F = ({ children }) => <span className="text-ide-amber">{children}</span>;

const lines = [
  <><K>const</K> <F>kanish</F> = {"{"}</>,
  <>{"  "}<P>studio</P>: <S>Zlaark</S>,</>,
  <>{"  "}<P>base</P>: <S>Amritsar, India</S>,</>,
  <>{"  "}<P>builds</P>: [<S>SaaS</S>, <S>mobile</S>, <S>AI</S>],</>,
  <>{"  "}<P>leads</P>: <S>every project</S>,</>,
  <>{"}"};</>,
  <> </>,
  <><K>await</K> kanish.<F>build</F>(<S>your idea</S>);</>,
];

// Types itself in once with CSS. The text is always in the page.
export default function HeroCode() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -bottom-3 -right-3 left-6 top-6 rounded-xl bg-ide-coral md:-right-2" />
      <figure className="relative overflow-hidden rounded-xl border border-ide-line bg-ide-panel shadow-2xl">
        <div className="flex items-center gap-3 border-b border-ide-line bg-ide-tab px-4 py-3">
          <Image src="/KanishKumar.webp" alt="Kanish Kumar" width={96} height={96} priority className="h-12 w-12 rounded-lg object-cover" />
          <figcaption>
            <span className="block text-sm font-semibold text-ide-strong">Kanish Kumar</span>
            <span className="block font-code text-xs text-ide-muted">kanish.ts</span>
          </figcaption>
        </div>
        <pre className="overflow-x-auto px-2 py-5 font-code text-sm leading-7 text-ide-text xl:text-[13px]">
          <code>
            {lines.map((line, i) => (
              <span key={i} className="flex">
                <span aria-hidden="true" className="w-8 shrink-0 select-none pr-3 text-right text-ide-muted">{i + 1}</span>
                <span className="type-line whitespace-pre" style={{ animationDelay: `${0.25 + i * 0.22}s` }}>
                  {line}
                  {i === lines.length - 1 && <span aria-hidden="true" className="caret" />}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </figure>
    </div>
  );
}
