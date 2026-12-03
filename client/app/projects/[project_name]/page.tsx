import Image from "next/image";
import { notFound } from "next/navigation";
import TeamMembers from "../../components/TeamMembers";
import styles from "./page.module.css";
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
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <h1 className={styles.title}>{project.title}</h1>
        <TeamMembers members={project.team} />
      </aside>

      <main className={styles.content}>
        <div className={styles.hero}>
          {project.heroImage ? (
            <Image src={project.heroImage} alt={project.title} fill priority sizes="600px" />
          ) : (
            <ImageIcon />
          )}
        </div>

        {project.sections.map((s, i) => <DetailSection {...s} key={i} reverse={i % 2 == 0 ? false : true}></DetailSection>)}

        <section className={styles.section}>
          <h2 className={styles.resourcesHeading}>Key Resources</h2>
          <ul className={styles.resources}>
            {project.resources.map((r) => (
              <li key={r.label}>
                <a href={r.href}>{r.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div >
  );
}

export default function ProjectPage({ params }: PageProps) {
  return (
    <Suspense
      // Empty page shell shown while the project loads (same layout, no content)
      fallback={
        <div className={styles.page}>
          <aside className={styles.sidebar} />
          <main className={styles.content} />
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}