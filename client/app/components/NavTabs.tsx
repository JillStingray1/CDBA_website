"use client";

import { useSearchParams } from "next/navigation";
import { ReactNode } from "react";

type Tab = {
    label: string;
    content: ReactNode;
};

export default function NavTabs({ tabs }: { tabs: Tab[] }) {
    // The selected tab lives in the URL (?tab=Projects), so it survives refresh and back
    const requested = useSearchParams().get("tab");
    const activeLabel = tabs.find((tab) => tab.label === requested)?.label ?? tabs[0]?.label;

    const selectTab = (label: string) => {
        window.history.replaceState(null, "", `?tab=${encodeURIComponent(label)}`);
    };

    return (
        <>
            <nav className="bg-[#0033ff] px-2 pt-1">
                <ul className="flex justify-center gap-1 sm:gap-4">
                    {tabs.map(({ label }) => {
                        const active = label === activeLabel;

                        return (
                            <li key={label}>
                                <button
                                    type="button"
                                    onClick={() => selectTab(label)}
                                    aria-pressed={active}
                                    className={`cursor-pointer rounded-t-lg px-2 py-1.5 text-sm font-bold sm:px-3 sm:text-lg ${active ? "bg-white text-black" : "text-white hover:bg-white/15"
                                        }`}
                                >
                                    {label}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <main className="mx-auto w-full max-w-6xl px-6 py-10">
                {tabs.find((tab) => tab.label === activeLabel)?.content}
            </main>
        </>
    );
}