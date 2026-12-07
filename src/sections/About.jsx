import SectionWrapper from "../components/SectionWrapper";
import profileImage from "../assets/profile.jpg";

export default function About() {
  return (
    <SectionWrapper id="about" title="About">
      <img
        src={profileImage}
        alt="Portrait of Juss Joosep Holdt"
        width="160"
        height="160"
        loading="lazy"
        className="mb-6 h-40 w-40 object-cover"
      />
      <div className="max-w-[65ch] space-y-4">
        <p>
          I'm a junior software developer based in Tallinn. I studied software development at Tartu Applied
          College (September 2024 to May 2026).
        </p>
        <p>
          My school projects were built file by file in ChatGPT chats. In my current personal projects, I decide
          what to build and what it needs to do, and coding agents do most of the implementation.
        </p>
      </div>
    </SectionWrapper>
  );
}
