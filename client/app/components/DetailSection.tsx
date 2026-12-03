import Image from "next/image";

export type DetailSectionProp = {
    heading: string,
    body: string,
    image?: string,
    reverse?: boolean,
}

export default function DetailSection({ heading, body, image, reverse }: DetailSectionProp) {
    return (
        <section className="mb-8">
            <h2 className="text-xl font-bold">{heading}</h2>
            <div className={`flex w-full items-center justify-between gap-6 ${reverse ? "flex-row-reverse" : "flex-row"}`}>
                <div className="flex flex-1 flex-col space-y-4 px-2 max-w-4/5">
                    {body.split(/\n\s*\n/).map((paragraph, i) => (
                        <p key={i}>{paragraph.trim()}</p>
                    ))}
                </div>
                {image ? (
                    <Image
                        src={image}
                        alt={heading}
                        unoptimized
                        width={300}
                        height={200}
                        className="object-contain"
                    />
                ) : (
                    <div aria-hidden="true" className="w-[20px] shrink-0 self-stretch bg-blue-600" />
                )}
            </div>
        </section>
    );
}