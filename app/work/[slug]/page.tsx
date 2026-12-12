import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EscClose from "@/components/EscClose";
import Headline from "@/components/Headline";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.name, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="flex min-h-svh flex-col justify-center gap-10 py-28">
      <div className="flex justify-between gap-4"><span className="label">{project.type}</span><EscClose /></div>

      <Headline as="h1" lines={project.name.split(" ")} offsets={[0, 8, 3]} className="text-[clamp(44px,12vw,190px)]" />

      <div className="grid gap-10 md:grid-cols-2">
        <dl className="label grid grid-cols-[90px_1fr] gap-x-4 gap-y-2 self-end border-t border-line pt-4 text-fg/80">
          <dt>Type</dt><dd>{project.type}</dd>
          <dt>Built with</dt><dd>{project.stack}</dd>
          <dt>Source</dt><dd>{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer" className="text-fg">GitHub ↗</a> : "Private"}</dd>
          <dt>Next</dt><dd><Link href={`/work/${next.slug}`} className="text-fg">{next.name} →</Link></dd>
        </dl>
        <div className="max-w-[52ch] md:ml-auto">
          <p className="text-lg [text-shadow:0_0_10px_#050505]">{project.summary}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-fg/80 [text-shadow:0_0_10px_#050505]">
            {project.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}
