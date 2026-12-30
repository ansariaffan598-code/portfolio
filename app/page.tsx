import Link from "next/link";
import Ledger from "@/components/Ledger";
import {
  profile,
  totals,
  projects,
  steps,
  skills,
  experience,
  certifications,
} from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            <h1 id="hero-title">{profile.headline}</h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="btn btn-primary" href={profile.resume} download>
                Download resume
              </a>
              <a className="btn btn-secondary" href="#work">
                See my work
              </a>
            </div>
          </div>
          <Ledger />
        </div>
      </section>

      <section className="wrap" aria-label="Results so far">
        <div className="totals">
          <ul>
            {totals.map((t) => (
              <li key={t.label}>
                <span className="value">{t.value}</span>
                <span className="label">{t.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="section wrap" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Work</h2>
          <p>
            Four internal apps I built at Multi Import LLP, the importer and distributor of Armaf
            fragrances in India, plus my final-year project.
          </p>
        </div>
        <ul className="work-list">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="work-row">
                <div>
                  <h3>{p.name}</h3>
                  <span className="kind">{p.kind}</span>
                </div>
                <div className="work-main">
                  <div>
                    <p className="summary">{p.summary}</p>
                    <span className="result">{p.result}</span>
                  </div>
                  <span className="more">Read case study</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="how-i-build" className="section wrap" aria-labelledby="build-title">
        <div className="section-head">
          <h2 id="build-title">How I build</h2>
          <p>
            I write the spec and make the decisions. Claude Code writes the code. Every app goes
            through the same four steps.
          </p>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <dl className="skills" aria-label="Tools I work with">
          {skills.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experience" className="section wrap" aria-labelledby="exp-title">
        <div className="section-head">
          <h2 id="exp-title">Experience</h2>
          <p>Intern to full-time in three months.</p>
        </div>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.title}>
              <span className="when">{e.when}</span>
              <div>
                <h3>{e.title}</h3>
                <span className="where">{e.where}</span>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="certs">
          <h3>Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name} <span>({c.by}, {c.when})</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="contact wrap" aria-labelledby="contact-title">
        <div className="box">
          <h2 id="contact-title">Need internal tools or automation built?</h2>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.resume} download>
              Resume (PDF)
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer wrap">
        <p>
          {profile.name}, {profile.location}. This site was built with Next.js and Claude Code.
        </p>
      </footer>
    </>
  );
}
