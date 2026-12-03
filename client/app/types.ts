import { DetailSectionProp } from "./components/DetailSection";

export type Project = {
  title: string;
  heroImage?: string; // optional; falls back to a grey placeholder
  sections: DetailSectionProp[];
  team: TeamMember[];
  resources: Resource[];
};

export type TeamMember = {
  name: string;
  role: string;
  avatar?: string; // optional image URL; falls back to a placeholder icon
};


export type Resource = {
  label: string;
  href: string;
};