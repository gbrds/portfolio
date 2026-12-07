import { useState } from "react";
import Lightbox from "./Lightbox";

// One project: used for both personal (agent-driven) and school projects.
export default function ProjectEntry({ project }) {
  const { title, team, year, description, figures, stack, images, imagesPortrait, link, liveLink } =
    project;
  const meta = [team && "Team project", year].filter(Boolean).join(" · ");
  // Landscape screenshots stack on small screens; portrait phone screenshots stay in a row.
  const columns =
    images?.length === 1 ? "grid-cols-1" : imagesPortrait ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-3";
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <article>
      <h3 className="text-xl">{title}</h3>
      {meta && <p className="text-muted">{meta}</p>}

      <div className="mt-4 max-w-[65ch] space-y-4">
        {description.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {figures && (
        <div className="mt-6 space-y-6">
          {figures.map((figure, i) => (
            <figure key={figure.src}>
              <button type="button" aria-haspopup="dialog" onClick={() => setOpenIndex(i)} className="block w-full">
                <img
                  src={figure.src}
                  alt={figure.alt}
                  width={figure.width}
                  height={figure.height}
                  loading="lazy"
                  className="w-full rounded border border-rule"
                />
              </button>
              <figcaption className="mt-2 max-w-[65ch] text-muted">{figure.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <p className="mt-4 max-w-[65ch] text-muted">
        <span className="font-semibold text-ink">Stack:</span> {stack.join(", ")}
      </p>

      {images && (
        <div className={`mt-6 grid ${columns} items-start gap-2 md:gap-4`}>
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(i)}
              className="block w-full"
            >
              <img src={image.src} alt={image.alt} loading="lazy" className="w-full border border-rule" />
            </button>
          ))}
        </div>
      )}

      {openIndex !== null && (
        <Lightbox
          label={`${title} screenshots`}
          images={figures ?? images}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}

      <p className="mt-4">
        <a href={link} target="_blank" rel="noopener noreferrer">
          Code on GitHub
        </a>
        {liveLink && (
          <>
            {" · "}
            <a href={liveLink} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          </>
        )}
      </p>
    </article>
  );
}
