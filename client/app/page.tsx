import Image from "next/image";
import ProjectCard from "./components/ProjectCard";
import { projectTraceSource } from "next/dist/build/swc/generated-native";
import { projects } from "./mock_data";
import ProjectSection from "./components/ProjectSection";


export default function Home() {
  return (
    <div>
      <ProjectSection projects={projects} ></ProjectSection>

    </div>
  );
}
