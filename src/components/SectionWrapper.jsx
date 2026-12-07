export default function SectionWrapper({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-16 scroll-mt-4 md:mt-24">
      <h2 id={`${id}-title`} className="mb-8 text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
