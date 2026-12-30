import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}, a case study by ${profile.name}`,
    description: p.summary,
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="case wrap">
      <Link href="/#work" className="back">
        All work
      </Link>

      <header className="case-head">
        <h1>{p.name}</h1>
        <p className="meta">
          {p.kind}, {p.year}
        </p>
        <p className="lead">{p.summary}</p>
      </header>

      <div className="case-body">
        <div>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </div>
        <div>
          <h2>What I built</h2>
          <ul>
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <div className="result">
          <h2>Result</h2>
          <p>{p.result}</p>
        </div>
        <div>
          <h2>Stack</h2>
          <p className="stack">{p.stack.join(", ")}</p>
        </div>
        {p.images.length > 0 && (
          <div>
            <h2>Screenshots</h2>
            <div className="shots">
              {p.images.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt={`${p.name} screenshot ${i + 1}`} loading="lazy" />
              ))}
            </div>
          </div>
        )}
        {p.video && (
          <div>
            <h2>Demo</h2>
            <p>
              <a href={p.video} target="_blank" rel="noopener noreferrer">
                Watch the demo video
              </a>
            </p>
          </div>
        )}
        <div>
          <h2>Code</h2>
          {p.code ? (
            <p>
              <a href={p.code} target="_blank" rel="noopener noreferrer">
                View the code on GitHub
              </a>
            </p>
          ) : (
            <p className="muted">
              {p.codeNote} Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </div>
      </div>

      <p className="next-project">
        Next: <Link href={`/work/${next.slug}`}>{next.name}</Link>
      </p>
    </article>
  );
}
