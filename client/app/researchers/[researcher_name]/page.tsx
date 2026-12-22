import Image from "next/image";
import { notFound } from "next/navigation";
import { PersonIcon } from "@/app/components/TeamMembers";
import { Project, TeamMember } from "@/app/types";
import { researchers } from "@/app/mock_data";
import { Suspense } from "react";
import Link from "next/link";
import HorizontalProjCard from "@/app/components/HorizontalProjCard";

type PageProps = {
    params: Promise<{ researcher_name: string }>;
};


export type ResearcherProp = {
    researcher: TeamMember,
    projects: Project[],
}

export default function Page({ params }: PageProps) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Researcher params={params} />
        </Suspense>
    );
}

async function Researcher({ params }: PageProps) {
    const { researcher_name } = await params;

    const entry = researchers[researcher_name];
    if (!entry) notFound();
    const { researcher, projects } = entry;

    return (
        <div className="flex flex-col gap-6">
            <div className="bg-primary text-primary-foreground flex justify-center">
                <div className="flex md:flex-row flex-col w-3/4 max-w-[1680px] gap-20 items-center p-5">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold">{researcher.name}</h1>
                        <div className="relative h-50 w-50 shrink-0 overflow-hidden rounded-full ">
                            {researcher.avatar ? (
                                <Image
                                    src={researcher.avatar}
                                    alt={researcher.name}
                                    fill
                                    sizes="180px"
                                    className="object-cover"
                                />
                            ) : (
                                <PersonIcon />
                            )}
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">Background and Research Area</h2>
                        <p>{researcher.description ? researcher.description : ""}</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center gap-6">
                <div className="flex flex-col w-3/4 max-w-[1680px]">
                    <h1 className="text-2xl font-bold">Contact Info</h1>
                    {researcher.research_link ? (<Link href={researcher.research_link} className="text-primary underline"> UWA Profile and Research Repository</Link>) : ""}
                </div>

                <div className="flex flex-col w-3/4 max-w-[1680px] gap-6">
                    <h1 className="text-3xl font-bold">Projects</h1>
                    {Object.entries(projects).map(([id, project], i) => (
                        <HorizontalProjCard key={id} href={id} project={project} />
                    ))}
                </div>
            </div>

        </div>
    );
}