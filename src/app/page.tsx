import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  apps,
  certifications,
  education,
  ideas,
  leadership,
  profile,
  projects,
  skills,
  updates,
} from "@/data/portfolio";
import ProjectPoster from "@/components/ProjectPoster";
import IdeaCard from "@/components/IdeaCard";
import SunMoon from "@/components/SunMoon";
import Image from "next/image";
import Link from "next/link";

/** A section heading, the same everywhere. */
function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[26px] font-medium tracking-tight">{children}</h2>;
}

/** Date on the left, text on the right, a hairline between rows. */
function Row({ left, children }: { left: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
      <p className="text-[14px] text-faint">{left}</p>
      <div className="text-[15px] leading-relaxed">{children}</div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ---- Hello ------------------------------------------------------ */}
      <section
        id="home"
        className="relative grid items-center gap-8 pb-12 pt-8 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-28"
      >
        {/* Below xl the page margin is too narrow for Backdrop's sun/moon, so it lives here. */}
        <SunMoon className="absolute right-0 top-6 -z-10 w-24 md:top-2 xl:hidden" />
        <div>
          <h1 className="text-[34px] font-medium tracking-tight sm:text-[40px]">Hi, I’m Neeraj 👋</h1>
          <p className="mt-5 text-[16px] leading-[1.75]">
            I’m a computer science graduate from <b className="font-medium">VIT-AP</b> who’s into{" "}
            <b className="font-medium">AI and ML</b>: LLMs, AI agents and generative AI. I like turning ideas into
            products, from the first sketch to something people download and use every day.
          </p>
          <p className="mt-4 text-[16px] leading-[1.75]">
            Recently I made an app called{" "}
            <a href="https://getpingdrop.vercel.app" target="_blank" rel="noopener noreferrer" className="link">
              PingDrop
            </a>{" "}
            that connects your Mac and Android phone.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link href="/projects" className="pill">
              View projects <ArrowUpRight size={14} />
            </Link>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="pill">
              Résumé <ArrowDown size={14} />
            </a>
          </div>
        </div>

        <Image
          src="/neeraj.jpg"
          alt="Neeraj"
          width={902}
          height={1200}
          sizes="(min-width: 768px) 360px, 220px"
          priority
          className="order-first aspect-[4/5] w-full max-w-[220px] rounded-sm object-cover object-[50%_40%] md:order-none md:max-w-[360px] md:justify-self-end"
        />
      </section>

      {/* ---- Apps ------------------------------------------------------- */}
      <section id="apps" className="py-12">
        <Heading>Apps</Heading>
        <p className="mt-2 text-[15px] text-muted">Apps designed, built and published.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {apps.map((a) => (
            <article key={a.name} className="flex flex-col rounded-md border border-line bg-surface p-5">
              <div className="flex items-center gap-3.5">
                <Image src={a.icon} alt="" width={56} height={56} className="h-14 w-14 rounded-[13px]" />
                <div>
                  <h3 className="text-[18px] font-medium">{a.name}</h3>
                  <p className="text-[13px] text-faint">{a.platforms}</p>
                </div>
              </div>
              <p className="mt-4 text-[15px] font-medium">{a.tagline}</p>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{a.description}</p>
              {a.launched && <p className="mt-4 text-[13px] text-faint">{a.launched}</p>}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                {a.caseStudy && (
                  <Link href={a.caseStudy} className="link font-medium text-accent">
                    Case study →
                  </Link>
                )}
                {a.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                    {l.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---- Projects --------------------------------------------------- */}
      <section id="projects" className="py-12">
        {/* Short versions here; the full story of each is on /projects. */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Heading>Featured projects</Heading>
            <p className="mt-2 text-[15px] text-muted">
              Short versions here — the full story of each is on the Projects page.
            </p>
          </div>
          <Link href="/projects" className="pill">
            See all projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-8 grid gap-12 md:grid-cols-2 md:gap-x-8">
          {projects.map((p) => (
            <article key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="block overflow-hidden rounded-sm">
                <ProjectPoster slug={p.slug} title={p.title} sizes="(min-width: 768px) 480px, 100vw" className="transition-transform duration-300 hover:scale-[1.02]" />
              </Link>
              <h3 className="mt-4 text-[18px] font-medium">
                <Link href={`/projects/${p.slug}`} className="link">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed">{p.summary}</p>
              <p className="mt-1 text-[13px] text-faint">{p.meta}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-4 text-[14px] leading-relaxed text-muted marker:text-faint">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-faint">{p.stack.join(" · ")}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                <Link href={`/projects/${p.slug}`} className="link font-medium text-accent">
                  Read the full story →
                </Link>
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                    {l.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href="/projects" className="pill">
            All projects &amp; case studies <ArrowRight size={14} />
          </Link>
          <p className="text-[14px] text-muted">How each one works, the decisions behind it and what broke.</p>
        </div>
      </section>

      {/* ---- Ideas ------------------------------------------------------ */}
      <section id="ideas" className="py-12">
        <Heading>Ideas</Heading>
        <p className="mt-2 text-[15px] text-muted">Concepts I’m exploring, each with a live demo.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ideas.map((idea) => (
            <IdeaCard key={idea.slug} idea={idea} />
          ))}
        </div>
      </section>

      {/* ---- Updates ---------------------------------------------------- */}
      <section id="updates" className="py-12">
        <Heading>Updates</Heading>
        <div className="mt-6 border-t border-line">
          {updates.map((u) => (
            <Row key={u.date + u.text} left={u.date}>
              {u.text}
              {u.tag && <span className="ml-2 text-[13px] text-accent">{u.tag}</span>}
            </Row>
          ))}
        </div>
      </section>

      {/* ---- Skills ----------------------------------------------------- */}
      <section id="skills" className="py-12">
        <Heading>Skills</Heading>
        <div className="mt-6 border-t border-line">
          {skills.map((s) => (
            <Row key={s.group} left={s.group}>
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span key={i} className="rounded-md bg-chip px-2.5 py-1 text-[14px]">
                    {i}
                  </span>
                ))}
              </div>
            </Row>
          ))}
        </div>
      </section>

      {/* ---- About: education, leadership, certificates ----------------- */}
      <section id="about" className="py-12">
        <Heading>Education</Heading>
        <div className="mt-6 border-t border-line">
          {education.map((e) => (
            <Row key={e.institution} left={e.period}>
              <p className="font-medium">{e.institution}</p>
              <p className="text-muted">{e.credential}</p>
            </Row>
          ))}
        </div>

        <div className="mt-14">
          <Heading>Positions of responsibility</Heading>
          <div className="mt-6 border-t border-line">
            {leadership.map((l) => (
              <Row key={l.role} left={l.period}>
                <span className="font-medium">{l.role}</span>
                <span className="text-muted"> · {l.org}</span>
              </Row>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <Heading>Certifications</Heading>
          <div className="mt-6 border-t border-line">
            {certifications.map((c) => (
              <Row key={c.name} left={c.year}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="link font-medium">
                  {c.name}
                </a>
                <span className="text-muted"> · {c.issuer}</span>
              </Row>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
