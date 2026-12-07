import SectionWrapper from "../components/SectionWrapper";
import ProjectEntry from "../components/ProjectEntry";
import { schoolProjects } from "../content/projects";

export default function SchoolWork() {
  return (
    <SectionWrapper id="school" title="School work">
      <p className="mb-12 max-w-[65ch] text-muted">
        Projects from my software development studies. These were built file by file in ChatGPT chats.
      </p>
      <div className="space-y-16">
        {schoolProjects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
