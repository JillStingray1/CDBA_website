import { Project } from "../types";
import Image from "next/image";
import ImageIcon from "./ImageIcon";
import Link from "next/link";

type HorizontalProjCardProps = {
    project: Project;
    href: string;
};

export default function HorizontalProjCard({ project, href }: HorizontalProjCardProps) {
    const { title, heroImage, sections } = project;
    const summary = sections[0]?.body;

    return (
        <Link
            href={`/projects/${href}`}
            className="block overflow-hidden rounded-xl shadow-xl transition hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
        >
            <article className="flex flex-col sm:flex-row">
                <div className="relative aspect-video w-full shrink-0 bg-gray-100 sm:w-2/5">
                    {heroImage ? (
                        <Image
                            src={heroImage}
                            alt={title}
                            fill
                            sizes="(min-width: 640px) 40vw, 100vw"
                            className="object-cover"
                        />
                    ) : (
                        <ImageIcon aria-hidden className="absolute inset-0 m-auto size-12 text-gray-400" />
                    )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-4">
                    <h2 className="text-2xl font-semibold">{title}</h2>
                    {summary && <p className="line-clamp-3">{summary}</p>}
                </div>
            </article>
        </Link>
    );
}