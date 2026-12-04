import { useEffect, useRef, useState } from "react";

// True once the element has scrolled into view (fires only once).
export const useInView = (threshold = 0.2) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
};

const hiddenState = {
  up: "translate-y-6",
  left: "-translate-x-8",
  right: "translate-x-8",
};

// Fades and slides its children in when scrolled into view.
export const Reveal = ({ children, delay = 0, from = "up", className = "" }) => {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView
          ? "translate-x-0 translate-y-0 opacity-100"
          : `${hiddenState[from]} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
};