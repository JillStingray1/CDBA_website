import ProjectCard from "./ProjectCard"; // adjust the path
import { Project } from "../types";

type ProjectSectionProps = {
    projects: Record<string, Project>;
};

export default function ProjectSection({ projects }: ProjectSectionProps) {
    return (
        <section className="mx-auto w-full max-w-7xl px-4 py-12">
            <h2 className="mb-6 text-3xl font-bold">Projects</h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(projects).map(([id, project], i) => (
                    <ProjectCard key={id} href={id} project={project} />
                ))}
            </div>
        </section>
    );
}
