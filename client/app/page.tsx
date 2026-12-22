import { Suspense } from "react";
import ImageIcon from "./components/ImageIcon"; // adjust to your folder
import NavTabs from "./components/NavTabs";
import ProjectSection from "./components/ProjectSection";
import { projects } from "./mock_data";

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

function TextSection({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-1 pl-3 text-sm leading-relaxed">{body}</p>
    </section>
  );
}

export default function HomePage() {
  const tabs = [
    {
      label: "About Us",
      content: (
        <div className="flex flex-col gap-4">
          <TextSection title="About Us" body={lorem} />
          <TextSection title="Directors message" body={lorem} />
        </div>
      ),
    },
    // Replace these placeholders with your real content
    { label: "Projects", content: <ProjectSection projects={projects}></ProjectSection> },
    { label: "Students", content: <TextSection title="Students" body={lorem} /> },
  ];

  // Suspense is required because NavTabs reads the URL with useSearchParams
  return (
    <>
      <div className="flex h-72 flex-col items-center justify-center gap-3 bg-neutral-500 px-4">
        <ImageIcon aria-hidden className="size-12 text-white" />
        <h1 className="text-center text-3xl font-bold text-white">Center for Business Data Analytics</h1>
      </div>
      <Suspense>
        <NavTabs tabs={tabs} />
      </Suspense>
    </>
  );
}