import { Project } from "../types";
import Image from "next/image";
import ImageIcon from "./ImageIcon";

type ProjectCardProp = {
    project: Project;
}

export default function ProjectCard({ project, }: ProjectCardProp) {
    const { title, heroImage, sections, team } = project;
    const lead = team[0]?.name;
    const summary = sections[0]?.body;

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-xl shadow-xl">
            <div className="relative aspect-video w-full bg-gray-100">
                {heroImage ? (
                    <Image
                        src={heroImage}
                        alt={title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                    />
                ) : (
                    <ImageIcon aria-hidden className="absolute inset-0 m-auto size-12 text-gray-400" />
                )}
            </div>

            <div className="flex flex-col gap-2 p-4">
                <h2 className="text-2xl font-semibold">{title}</h2>
                {lead && <p className="text-sm text-gray-500">Led by {lead}</p>}
                {summary && <p className="line-clamp-3">{summary}</p>}
            </div>
        </article>
    );
}