import AskMohit from "../components/AskMohit";
import Demo from "../components/Demo";
import Experience from "../components/Experience";
import Nav from "../components/Nav";
import Palette from "../components/Palette";
import Pipeline from "../components/Pipeline";
import SmoothScroll from "../components/SmoothScroll";
import Stats from "../components/Stats";
import { availability, education, person, projects, skills } from "./content";

function SectionHead({ id, title, children }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-3 text-lg text-muted">{children}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <Palette />
      <AskMohit />

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          <div>
            <p className="font-mono text-[13px] text-ok">
              <span className="mr-2 inline-block size-2 animate-pulse rounded-full bg-ok align-middle" />
              Open to AI Engineer roles
            </p>
            <h1 className="mt-4 font-display text-[clamp(3.2rem,8vw,6.2rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-ink">
              Mohit
              <br />
              Parashar
            </h1>
            <p className="mt-5 font-display text-xl font-semibold text-accent sm:text-2xl">
              {person.role}, building AI people can trust
            </p>
            <p className="mt-5 max-w-xl text-[17px] text-muted">{person.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                See what I've built
              </a>
              <a href={`mailto:${person.email}`} className="btn">
                Email me
              </a>
              <a href={person.github} className="btn" target="_blank" rel="noopener">
                GitHub
              </a>
              <a href={person.linkedin} className="btn" target="_blank" rel="noopener">
                LinkedIn
              </a>
            </div>
          </div>
          <div>
            <Pipeline />
            <p className="mt-3 text-center text-[13px] text-muted">Two real questions, run through two of my systems.</p>
          </div>
        </section>

        <Stats />

        {/* Projects */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <SectionHead id="work" title="Things I've built and shipped">
            Each one is live. Try the demos, read the code, or ask the assistant how they work.
          </SectionHead>
          <div className="mt-14 space-y-24">
            {projects.map((p, i) => (
              <article id={p.slug} key={p.slug} className="grid scroll-mt-24 items-start gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="font-mono text-[13px] text-muted">0{i + 1} / 0{projects.length}</p>
                  <h3 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{p.name}</h3>
                  <p className="mt-3 font-display text-xl font-medium leading-snug text-accent">{p.summary}</p>
                  <p className="mt-4 text-muted">{p.body}</p>
                  <dl className="mt-6 space-y-4">
                    {p.checks.map(([figure, meaning]) => (
                      <div key={figure}>
                        <dt className="font-display text-2xl font-bold">
                          <mark className="hl">{figure}</mark>
                        </dt>
                        <dd className="mt-1 text-[15.5px] text-muted">{meaning}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
                    {p.stack.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[12.5px] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener">
                      Try the live demo
                    </a>
                    <a className="btn" href={p.code} target="_blank" rel="noopener">
                      Read the code
                    </a>
                  </div>
                </div>
                <figure className={`lg:sticky lg:top-24 ${i % 2 ? "lg:order-1" : ""}`}>
                  <div className="rounded-xl border border-line bg-surface p-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
                    <Demo src={p.video} poster={p.poster} label={`${p.name}: ${p.caption}`} />
                  </div>
                  <figcaption className="mt-3 text-[14px] text-muted">{p.caption}</figcaption>
                </figure>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="border-t border-line bg-bg/60">
          <div className="mx-auto max-w-4xl px-5 py-20 sm:py-28">
            <SectionHead id="experience" title="Experience">
              Open a role to see the details.
            </SectionHead>
            <Experience />
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <SectionHead id="skills" title="What I work with" />
            <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {skills.map(([group, list]) => (
                <div key={group} className="bg-surface p-6">
                  <dt className="font-display text-lg font-semibold text-ink">{group}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {list.split(", ").map((s) => (
                      <span key={s} className="rounded-md bg-raised px-2.5 py-1 text-[14px] text-muted">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-muted">
              <span className="font-semibold text-ink">Education:</span> {education.degree}, {education.school}, {education.when}
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
            <h2 id="contact" className="max-w-3xl font-display text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink">
              Let's build AI people can <mark className="hl">trust</mark>.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted">{availability}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${person.email}`} className="btn btn-primary">
                {person.email}
              </a>
              <a href={person.linkedin} className="btn" target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a href={person.github} className="btn" target="_blank" rel="noopener">
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-[13px] text-muted">
          <p>Built with Next.js, Tailwind CSS, Motion and Groq. The assistant answers from this page and my GitHub repos.</p>
          <p>
            Press <kbd>Ctrl K</kbd> to jump anywhere.
          </p>
        </div>
      </footer>
    </>
  );
}
