import { useEffect, useRef } from "react";

const buttonClass = "text-accent underline decoration-1 underline-offset-4 hover:decoration-2";

// Full-size image viewer on the same page. The native modal <dialog> provides
// Esc to close, keeps focus inside, and returns it to the thumbnail afterwards.
export default function Lightbox({ label, images, index, onChange, onClose }) {
  const ref = useRef(null);
  const image = images[index];
  const step = (delta) => onChange((index + delta + images.length) % images.length);

  useEffect(() => {
    ref.current.showModal();
  }, []);

  const handleKeyDown = (event) => {
    if (images.length < 2) return;
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      // Only a click on the backdrop has the dialog itself as its target
      onClick={(event) => event.target === ref.current && ref.current.close()}
      className="max-h-[95vh] max-w-[95vw] bg-paper text-ink backdrop:bg-ink/80"
    >
      <div className="p-4">
        <div className="mb-4 flex items-center justify-between gap-6">
          {images.length > 1 && (
            <div className="flex items-center gap-4">
              <button type="button" className={buttonClass} onClick={() => step(-1)}>
                Previous
              </button>
              <span className="text-muted">
                {index + 1}/{images.length}
              </span>
              <button type="button" className={buttonClass} onClick={() => step(1)}>
                Next
              </button>
            </div>
          )}
          <button type="button" className={`ml-auto ${buttonClass}`} onClick={() => ref.current.close()}>
            Close
          </button>
        </div>
        <img src={image.src} alt={image.alt} className="mx-auto max-h-[80vh] max-w-full" />
      </div>
    </dialog>
  );
}
