import { useEffect, useRef, useState } from "react";
import Title from "./Title";
import engineeringImage1 from "../assets/imagesForOverViewAndFacts/Engineers_Inspect_Steel_Framework.webp"
import engineeringImage2 from "../assets/imagesForOverViewAndFacts/Engineers_Overseeing_High-Rise_Construction.webp"

const facts = [
  { number: "2019", label: "Established", detail: "Our journey began" },
  { number: "08", label: "Team Members", detail: "Engineering professionals" },
  { number: "20+", label: "Projects", detail: "Completed by 2021" },
  { number: "2 Continents", label: "Project Reach", detail: "India and Africa" },
];

const services = [
  "Structural Design & Drafting",
  "Structural Peer Review",
  "Structural Audit",
  "Value Engineering",
  "Cost Optimisation",
  "BOQ & Bar Bending Schedules",
  "Structural Steel Detailing",
  "Connection Design",
];

const projects = [
  {
    number: "01",
    title: "Dr. Babasaheb Ambedkar Statue",
    location: "Mumbai, India",
    description:
      "Structural connection design and fabrication detailing for the 351 ft statue. Project ongoing.",
  },
  {
    number: "02",
    title: "NOSI Technological Park",
    location: "Cape Verde, Africa",
    description:
      "Structural design for five uniquely shaped composite buildings.",
  },
  {
    number: "03",
    title: "Khurja Super Thermal Power Project",
    location: "Khurja, India",
    description:
      "Connection design and fabrication detailing for CWPH and RWPH units for THDCIL.",
  },
  {
    number: "04",
    title: "Infrastructure & Industrial Projects",
    location: "Across India",
    description:
      "Selected works for IOCL, BHEL, Power Grid, RVNL and Assam PWD.",
  },
];

const software = [
  "STAAD Pro",
  "ETABS",
  "SAFE",
  "AutoCAD",
  "Tekla Structures",
  "IDEA StatiCa",
];

// ==========================================
// ANIMATION HELPERS
// ==========================================

// True once the element has scrolled into view (fires only once).
const useInView = (threshold = 0.2) => {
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
const Reveal = ({ children, delay = 0, from = "up", className = "" }) => {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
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

// Counts from 0 up to `to` when scrolled into view.
const CountUp = ({ to, pad = 0, suffix = "" }) => {
  const [ref, inView] = useInView(0.5);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    const start = performance.now();
    const duration = 1400;
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {String(value).padStart(pad, "0")}
      {suffix}
    </span>
  );
};

// Animates the leading number of a text like "08", "20+" or "2 Continents".
// Years (4 digits) and non-numeric text are shown as they are.
const AnimatedNumber = ({ value }) => {
  const match = /^(\d+)(.*)$/.exec(value);

  if (!match || match[1].length > 3) return <>{value}</>;

  return (
    <CountUp
      to={parseInt(match[1], 10)}
      pad={match[1].length}
      suffix={match[2]}
    />
  );
};

// ==========================================
// OVERVIEW SECTION
// ==========================================

const OverviewSection = () => {
  return (
    <section
      id="overview"
      className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Company Overview */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal from="left">
            <Title
              title="Engineering Excellence, Built on Trust"
              subtitle="A structural engineering consultancy delivering design, detailing and review for complex structures across India and Africa."
            />

            <p className="leading-8 text-body">
              Tectonic Engineering Solution LLP is a structural engineering
              consultancy based in Rajendra Place, New Delhi. <strong className="text-yellow-700">Established in
              2019</strong> as a proprietary firm, it was formally restructured as an
              LLP in 2025.
            </p>

            <p className="mt-4 leading-8 text-body">
              Our team delivers engineering solutions for buildings,
              industrial structures and infrastructure projects, as well as
              the evaluation, renovation and repair of existing structures.
              We combine technical expertise with modern design and detailing
              tools to support projects from design through fabrication.
            </p>

            <div className="mt-7">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-heading">
                Engineering Software
              </h3>

              <div className="flex flex-wrap gap-2">
                {software.map((tool, index) => (
                  <Reveal key={tool} delay={200 + index * 80}>
                    <span className="block rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-body transition hover:-translate-y-0.5 hover:border-secondary">
                      {tool}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Two Project Images */}
          <Reveal
            from="right"
            delay={150}
            className="relative pb-10 pl-4 sm:pl-10"
          >
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src={engineeringImage1}
                alt="Structural engineering project"
                className="h-72 w-full object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none sm:h-96"
                loading="lazy"
              />
            </div>

            <div className="relative -mt-24 w-3/5 overflow-hidden rounded-xl border-4 border-surface shadow-xl">
              <img
                src={engineeringImage2}
                alt="Engineering detailing and construction"
                className="h-40 w-full object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none sm:h-52"
                loading="lazy"
              />
            </div>

            <div className="absolute right-0 top-5 hidden rounded-xl bg-primary px-5 py-4 text-surface shadow-lg sm:block">
              <p className="text-3xl font-extrabold text-secondary">2019</p>
              <p className="mt-1 text-xs text-surface/80">
                Established in New Delhi
              </p>
            </div>
          </Reveal>
        </div>

        {/* Fast Facts */}
        <div className="mt-20 grid grid-cols-2 gap-4 lg:mt-24 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 100}>
              <div className="h-full rounded-xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-lg sm:p-7">
                <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                  <AnimatedNumber value={fact.number} />
                </p>

                <h3 className="mt-3 font-bold text-heading">
                  {fact.label}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {fact.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OverviewSection;