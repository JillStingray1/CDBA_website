import Image from "next/image";
import { notFound } from "next/navigation";
import TeamMembers from "../../components/TeamMembers";
import { Suspense } from "react";
import ImageIcon from "@/app/components/ImageIcon";
import { projects } from "@/app/mock_data";
import DetailSection from "@/app/components/DetailSection";

// Tells Next which project pages exist at build time, so they can be prerendered.
export function generateStaticParams() {
  return Object.keys(projects).map((project_name) => ({ project_name }));
}

type PageProps = { params: Promise<{ project_name: string }> };

// Reads the URL param, so it has to live inside a Suspense boundary.
async function ProjectContent({ params }: PageProps) {
  const { project_name } = await params;
  const project = projects[project_name];

  if (!project) notFound();

  return (
    <div className="grid min-h-screen grid-cols-[220px_1fr] bg-background text-foreground max-[720px]:grid-cols-1">
      <aside className="bg-primary px-4 py-6 text-center text-primary-foreground">
        <h1 className="mb-8 text-2xl font-bold">{project.title}</h1>
        <TeamMembers members={project.team} />
      </aside>

      <main className="max-w-[760px] px-8 pt-4 pb-8">
        <div className="relative flex aspect-[580/297] w-full items-center justify-center overflow-hidden bg-[#777] text-white">
          {project.heroImage ? (
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 720px) 100vw, 600px"
              className="object-cover"
            />
          ) : (
            <ImageIcon />
          )}
        </div>

        {project.sections.map((s, i) => (
          <DetailSection {...s} key={i} reverse={i % 2 !== 0} />
        ))}

        <section className="px-3 pt-2">
          <h2 className="mt-4 mb-2 text-xl font-bold">Key Resources</h2>
          <ul className="list-none pl-1">
            {project.resources.map((r) => (
              <li key={r.label}>
                <a href={r.href} className="text-primary underline">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default function ProjectPage({ params }: PageProps) {
  return (
    <Suspense
      // Empty page shell shown while the project loads (same layout, no content)
      fallback={
        <div className="grid min-h-screen grid-cols-[220px_1fr] bg-background max-[720px]:grid-cols-1">
          <aside className="bg-primary" />
          <main className="max-w-[760px] px-8 pt-4 pb-8" />
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}