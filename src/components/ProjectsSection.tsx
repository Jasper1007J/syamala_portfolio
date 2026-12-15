import { work, profile as p } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="rule">
        {/* <span>02 / Projects</span> */}
        <span>{p.years}</span>
      </div>
      <h2>Projects</h2>
      {work.map(([category, entries], i) => (
        <ProjectCard key={category} group={[category, entries]} i={i} />
      ))}
    </section>
  );
}
