import SectionWrapper from "../components/SectionWrapper";

// Served from public/cv.pdf. BASE_URL adds the Vite base ("/portfolio/").
const cvUrl = `${import.meta.env.BASE_URL}cv.pdf`;

export default function CV() {
  return (
    <SectionWrapper id="cv" title="CV">
      <p className="max-w-[65ch]">
        <a href={cvUrl} download>
          Download my CV (PDF)
        </a>
      </p>
    </SectionWrapper>
  );
}
