import Demo from "./Demo";
import { education, experience, person, projects, proof, skills } from "./content";

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="sheet">
          <h1>{person.name}</h1>
          <p className="role">
            {person.role}, {person.location}
          </p>
          <p className="intro">{person.intro}</p>
          <nav className="links" aria-label="Contact and profiles">
            <a href={`mailto:${person.email}`}>Email me</a>
            <a href={person.linkedin}>LinkedIn</a>
            <a href={person.github}>GitHub</a>
          </nav>
        </div>

        <section className="proof sheet" aria-label="Two answers from my projects, with where each fact was checked">
          {proof.map((p, i) => (
            <figure className="checked" key={p.from} style={{ "--i": i }}>
              <figcaption className="asked">
                <span className="from">{p.from}</span> {p.question}
              </figcaption>
              <blockquote>
                {p.before}
                <mark>{p.fact}</mark>
                {p.after}
              </blockquote>
              <p className="note">{p.note}</p>
            </figure>
          ))}
        </section>
      </header>

      <section className="projects" aria-labelledby="work">
        <h2 id="work" className="sheet">Things I've built and shipped</h2>
        {projects.map((p) => (
          <article className="project" id={p.slug} key={p.slug}>
            <div className="sheet project-text">
              <h3>{p.name}</h3>
              <p className="summary">{p.summary}</p>
              <p>{p.body}</p>
              <dl className="results">
                {p.checks.map(([figure, meaning]) => (
                  <div key={figure}>
                    <dt><mark>{figure}</mark></dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
              <p className="stack">Built with {p.stack.join(", ")}.</p>
              <p className="actions">
                <a className="primary" href={p.demo}>Try the live demo</a>
                <a href={p.code}>Read the code</a>
              </p>
            </div>
            <figure className="screen">
              <Demo src={p.video} poster={p.poster} label={`${p.name}: ${p.caption}`} />
              <figcaption>{p.caption}</figcaption>
            </figure>
          </article>
        ))}
      </section>

      <section className="sheet experience" aria-labelledby="exp">
        <h2 id="exp">Experience</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.title}>
              <p className="when">{e.when}</p>
              <h3>{e.title}</h3>
              <p className="org">{e.org}</p>
              <ul>
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="sheet skills" aria-labelledby="skills">
        <h2 id="skills">What I work with</h2>
        <dl>
          {skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
        <h2 className="edu-head">Education</h2>
        <p>
          {education.degree}, {education.school}, {education.when}
        </p>
      </section>

      <footer className="sheet contact">
        <h2>Let's talk</h2>
        <p>I'm looking for AI Engineer roles where LLM features have to be right, not just impressive.</p>
        <p className="actions">
          <a className="primary" href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.linkedin}>LinkedIn</a>
          <a href={person.github}>GitHub</a>
        </p>
      </footer>
    </main>
  );
}
