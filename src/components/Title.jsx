import { useEffect, useState } from "react";
import { useInView } from "./Reveal";

const TYPING_SPEED = 30; // ms per character

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types the subtitle out once it scrolls into view.
// A hidden full copy reserves the space, so the layout never jumps,
// and screen readers get the whole sentence straight away.
const TypedSubtitle = ({ text, light }) => {
  const [ref, inView] = useInView(0.6);
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0));
  const done = count >= text.length;

  useEffect(() => {
    if (!inView || done) return undefined;
    const timer = setTimeout(() => setCount((value) => value + 1), TYPING_SPEED);
    return () => clearTimeout(timer);
  }, [inView, count, done]);

  return (
    <p
      ref={ref}
      className={`mt-5 grid max-w-2xl text-base leading-8 ${
        light ? "text-surface/80" : "text-muted"
      }`}
    >
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {text}
      </span>
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {text.slice(0, count)}
        <span
          className={`ml-0.5 inline-block h-[1.1em] w-0.5 bg-secondary align-text-bottom transition-opacity duration-700 ${
            done ? "opacity-0 delay-1000" : "animate-pulse motion-reduce:animate-none"
          }`}
        />
      </span>
      <span className="sr-only">{text}</span>
    </p>
  );
};

// `eyebrow` is the small line above the title. Pass one per section,
// or leave it out to show the company name.
const Title = ({ title, subtitle, eyebrow = "Tectonic Engineering", light = false }) => (
  <div className="mb-10">
    <p className="mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-secondary">
      <span className="h-0.5 w-8 bg-secondary" aria-hidden="true" />
      {eyebrow}
    </p>

    <h2
      className={`text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
        light ? "text-surface" : "text-heading"
      }`}
    >
      {title}
      <span className="text-secondary" aria-hidden="true">
        .
      </span>
    </h2>

    <div className="mt-5 h-1 w-16 rounded-full bg-secondary" aria-hidden="true" />

    {subtitle && <TypedSubtitle text={subtitle} light={light} />}
  </div>
);

export default Title;