import { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";

export function Page({ children }) {
  return (
    <div className="flex-1 bg-ide-bg">
      <div className="mx-auto max-w-5xl px-10 py-14 lg:px-8 md:px-5 md:py-10">{children}</div>
    </div>
  );
}

export function PageHeader({ title, children }) {
  return (
    <header className="mb-12 md:mb-9">
      <h1 className="text-5xl font-semibold leading-tight tracking-tight text-ide-strong md:text-4xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ide-text md:text-base">{children}</p>}
    </header>
  );
}

export function Section({ title, action, first, children }) {
  return (
    <section className={first ? undefined : "mt-20 md:mt-14"}>
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-ide-strong md:text-xl">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ButtonLink({ href, secondary, children }) {
  const external = !href.startsWith("/");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ${secondary
        ? "border border-ide-control text-ide-strong hover:bg-ide-hover"
        : "bg-ide-button text-ide-onAccent hover:bg-ide-buttonHover"}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children }) {
  const external = !href.startsWith("/");
  return (
    <Link href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-ide-accent underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}

export function Tech({ items }) {
  return <p className="font-code text-xs leading-relaxed text-ide-muted">{items.join(", ")}</p>;
}

// Only the picture of the card that was opened grows into the project page
const MORPH = { "open-project": "project-morph", default: "none" };

export function ProjectCard({ project, priority = false, morph = true }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ide-line bg-ide-card focus-within:border-ide-accent hover:border-ide-control">
      <ViewTransition name={morph ? `project-${project.slug}` : undefined} share={MORPH} default="none">
      <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-ide-bar">
        <Image
          src={project.img}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 45vw, 480px"
          className="object-cover object-top"
        />
      </div>
      </ViewTransition>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-ide-strong">
          <Link href={`/projects/${project.slug}`} transitionTypes={morph ? ["open-project"] : undefined} className="outline-none after:absolute after:inset-0 group-hover:text-ide-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-ide-muted">{project.type}</p>
        <p className="mb-4 mt-3 line-clamp-3 text-sm leading-relaxed">{project.summary}</p>
        <div className="mt-auto"><Tech items={project.technologies.slice(0, 4)} /></div>
      </div>
    </article>
  );
}

export function Quote({ item }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-2xl border border-ide-line bg-ide-card p-6">
      <blockquote className="leading-relaxed text-ide-text">“{item.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Image src={item.logo} alt="" width={40} height={40} unoptimized={item.logo.endsWith(".svg")} className="h-10 w-10 rounded bg-ide-bar object-contain p-1" />
        <span>
          <span className="block text-sm font-semibold text-ide-strong">{item.name}</span>
          <span className="block text-sm text-ide-muted">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function CallToAction({ title, children }) {
  return (
    <section className="mt-20 rounded-2xl border border-ide-line bg-ide-card p-8 md:mt-14 md:p-6">
      <h2 className="text-2xl font-semibold tracking-tight text-ide-strong md:text-xl">{title}</h2>
      <p className="mb-6 mt-3 max-w-xl leading-relaxed">{children}</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/book-a-call">Book a call</ButtonLink>
        <ButtonLink href="/contact" secondary>Send a message</ButtonLink>
      </div>
    </section>
  );
}
