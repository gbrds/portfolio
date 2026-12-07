import SectionWrapper from "../components/SectionWrapper";

export default function Contact() {
  return (
    <SectionWrapper id="contact" title="Contact">
      <ul className="space-y-2">
        <li>
          Email: <a href="mailto:joosep.holdt@gmail.com">joosep.holdt@gmail.com</a>
        </li>
        <li>
          <a href="https://github.com/gbrds" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/joosep-holdt-8b2846353/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </SectionWrapper>
  );
}
