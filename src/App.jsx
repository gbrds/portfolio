import React from "react";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";

import { sections } from "./content/sections";

import Hero from "./sections/Hero";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import SchoolWork from "./sections/SchoolWork";
import About from "./sections/About";
import CV from "./sections/CV";
import Contact from "./sections/Contact";

const sectionComponents = {
  home: Hero,
  experience: Experience,
  projects: Projects,
  school: SchoolWork,
  about: About,
  cv: CV,
  contact: Contact,
};

export default function App() {
  return (
    <div className="mx-auto max-w-[52rem] px-6">
      <Navbar />

      <main className="fade-in">
        {sections.map(
          (sec) =>
            sec.enabled &&
            React.createElement(sectionComponents[sec.id], {
              key: sec.id,
            })
        )}
      </main>

      <Footer />
    </div>
  );
}
