import SectionWrapper from "../components/SectionWrapper";
import { experience } from "../content/experience";

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience">
      <div className="space-y-8">
        {experience.map((job) => (
          <article key={job.id}>
            <h3 className="text-xl">{job.title}</h3>
            <p className="text-muted">{job.period}</p>
            <p className="mt-4 max-w-[65ch]">{job.description}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
