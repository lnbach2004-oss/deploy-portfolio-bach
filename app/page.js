import PortfolioClient from "./PortfolioClient";
import { getProjects, getAbout, getHonors, getSkillGroups } from "../lib/notion";
import {
  FALLBACK_PROJECTS,
  FALLBACK_ABOUT,
  FALLBACK_HONORS,
  FALLBACK_SKILLS,
} from "./fallback-content";

// Route-level hint for production ISR. Must be a static literal (Next.js
// requirement) -- the actual dev-vs-prod cache behavior is controlled per
// fetch call in lib/notion.js instead.
export const revalidate = 3600;

export default async function Home() {
  const [projects, about, honors, skillGroups] = await Promise.all([
    getProjects(),
    getAbout(),
    getHonors(),
    getSkillGroups(),
  ]);

  return (
    <PortfolioClient
      projects={projects.length ? projects : FALLBACK_PROJECTS}
      about={about.length ? about : FALLBACK_ABOUT}
      honors={honors.length ? honors : FALLBACK_HONORS}
      skillGroups={skillGroups.length ? skillGroups : FALLBACK_SKILLS}
    />
  );
}
