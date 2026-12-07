import SectionWrapper from "../components/SectionWrapper";
import ProjectEntry from "../components/ProjectEntry";
import { projects } from "../content/projects";

export default function Projects() {
  return (
    <SectionWrapper id="projects" title="Projects">
      <p className="mb-12 max-w-[65ch] text-muted">
        Personal project, built agent-driven.
      </p>
      <div className="space-y-16">
        {projects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
