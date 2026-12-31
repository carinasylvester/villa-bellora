import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { descriptions } from "./data";

export function Photo({
  id,
  sizes = "(max-width:760px) 100vw, 55vw",
  className = "",
}: {
  id: string;
  sizes?: string;
  className?: string;
}) {
  const hero = id === "dawn";
  return (
    <img
      key={id}
      className={className}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
      src={"./img/" + id + ".webp"}
      srcSet={
        hero
          ? undefined
          : "./img/" + id + "-sm.webp 800w, ./img/" + id + ".webp 1600w"
      }
      sizes={sizes}
      alt={descriptions[id]}
    />
  );
}
export function Gallery({ photos }: { photos: string[] }) {
  const [at, set] = useState(0);
  return (
    <div className="gallery">
      <Photo id={photos[at]} sizes="90vw" />
      <div>
        <button
          aria-label="Previous photograph"
          onClick={() => set((at + photos.length - 1) % photos.length)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {at + 1} / {photos.length}
        </span>
        <button
          aria-label="Next photograph"
          onClick={() => set((at + 1) % photos.length)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="sheet">
        <div className="sheethead">
          <span>Villa Bellora</span>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Crest() {
  return (
    <svg
      className="crest"
      viewBox="0 0 104 76"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        transform="translate(24 5) scale(.86)"
        fillRule="evenodd"
        d="M3 11H22V12H16L28 43L40 12H34V11H49V12H43L27 52H26L9 12H3ZM24 21H44C61 21 61 35 48 36C65 37 64 54 45 54H24V53H31V22H24ZM37 22V35H43C54 35 53 22 43 22ZM37 37V53H44C57 53 56 37 44 37Z"
      />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(104 0) scale(-1 1)" : ""}>
          <path d="M60 72Q4 60 18 20" fill="none" stroke="currentColor" />
          <path d="M17 26Q15 17 22 11Q22 20 17 26M16 36Q9 31 10 21Q16 27 16 36M17 42Q16 33 23 28Q22 37 17 42M21 49Q12 46 8 36Q17 41 21 49M28 57Q21 52 24 42Q28 47 28 57M36 62Q23 62 17 54Q27 55 36 62M45 66Q34 64 33 55Q39 57 45 66M50 69Q39 73 30 67Q39 65 50 69" />
        </g>
      ))}
    </svg>
  );
}
export function Details({ rows }: { rows: string[][] }) {
  return (
    <div className="details">
      {rows.map(([name, copy, price]) => (
        <details key={name}>
          <summary>{name}</summary>
          <p>
            {copy} <strong>{price}</strong>
          </p>
        </details>
      ))}
    </div>
  );
}
