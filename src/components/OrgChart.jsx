import { useEffect, useRef, useState } from "react";
const BOX_CLASS = "fill-primary/50";

const nodes = [
  { id: "mp", x: 365, y: 30, w: 170, h: 54, lines: ["Managing Partner"], delay: 0 },

  { id: "hd", x: 150, y: 150, w: 200, h: 52, lines: ["Head – Structure Design"], delay: 1150 },
  { id: "hs", x: 550, y: 150, w: 200, h: 52, lines: ["Head – Steel Detailing", "(LPM)"], delay: 1150 },

  { id: "se", x: 150, y: 270, w: 200, h: 52, lines: ["Sr. Engineer", "(Team Leader)"], delay: 1850 },
  { id: "mg", x: 550, y: 270, w: 200, h: 52, lines: ["Manager /", "Team Leader"], delay: 1850 },

  { id: "en", x: 90, y: 390, w: 140, h: 52, lines: ["Engineer /", "Jr. Engineer"], delay: 2900 },
  { id: "sd", x: 260, y: 390, w: 150, h: 52, lines: ["Sr. Detailer"], delay: 2900 },
  { id: "jd", x: 260, y: 510, w: 150, h: 52, lines: ["Jr. Draftsman"], delay: 3500 },

  { id: "mo", x: 470, y: 366, w: 130, h: 44, lines: ["Modeler"], delay: 2700 },
  { id: "ed", x: 700, y: 422, w: 130, h: 44, lines: ["Editor", "(Detailer)"], delay: 2850 },
  { id: "ck", x: 470, y: 478, w: 130, h: 44, lines: ["Checker"], delay: 3000 },
  { id: "qa", x: 700, y: 534, w: 130, h: 44, lines: ["QA / QC"], delay: 3150 },

  { id: "ad", x: 350, y: 610, w: 200, h: 48, lines: ["Administrative Staff"], delay: 3800 },
];

// d = SVG path, delay / dur in ms, thick = the heavy "Distribution of Works" arrow
const lines = [
  // Managing Partner to the two heads
  { d: "M450 84 V117", delay: 300, dur: 250 },
  { d: "M450 117 H250 M450 117 H650", delay: 550, dur: 350 },
  { d: "M250 117 V150 M650 117 V150", delay: 900, dur: 250 },

  // Heads to team leaders
  { d: "M250 202 V270 M650 202 V270", delay: 1500, dur: 350 },

  // Structure design side
  { d: "M250 322 V356", delay: 2200, dur: 200 },
  { d: "M250 356 H160 M250 356 H335", delay: 2400, dur: 300 },
  { d: "M160 356 V390 M335 356 V390", delay: 2700, dur: 200 },
  { d: "M335 442 V510", delay: 3200, dur: 300 },

  // Steel detailing side: one trunk, four branches
  { d: "M650 322 V556", delay: 2200, dur: 700 },
  { d: "M650 388 H600", delay: 2450, dur: 250 },
  { d: "M650 444 H700", delay: 2600, dur: 250 },
  { d: "M650 500 H600", delay: 2750, dur: 250 },
  { d: "M650 556 H700", delay: 2900, dur: 250 },

  // Side arrows (they start after the chart is built)
  { d: "M34 590 V131", delay: 4000, dur: 900 }, // left outer, up
  { d: "M350 634 H62 V271", delay: 4000, dur: 1100 }, // Admin Staff to left, up
  { d: "M550 634 H852 V271", delay: 4000, dur: 1100 }, // Admin Staff to right, up
  { d: "M880 120 V545", delay: 4000, dur: 900, thick: true }, // right outer, down
];

// Arrow tips. x / y is the point of the arrow, dir is where it points.
// delay = when the line before it finishes drawing.
const heads = [
  { x: 250, y: 150, dir: "down", delay: 1150 },
  { x: 650, y: 150, dir: "down", delay: 1150 },
  { x: 250, y: 270, dir: "down", delay: 1850 },
  { x: 650, y: 270, dir: "down", delay: 1850 },
  { x: 160, y: 390, dir: "down", delay: 2900 },
  { x: 335, y: 390, dir: "down", delay: 2900 },
  { x: 335, y: 510, dir: "down", delay: 3500 },
  { x: 600, y: 388, dir: "left", delay: 2700 },
  { x: 700, y: 444, dir: "right", delay: 2850 },
  { x: 600, y: 500, dir: "left", delay: 3000 },
  { x: 700, y: 556, dir: "right", delay: 3150 },

  { x: 34, y: 122, dir: "up", delay: 4900 },
  { x: 62, y: 262, dir: "up", delay: 5100 },
  { x: 852, y: 262, dir: "up", delay: 5100 },
  { x: 880, y: 565, dir: "down", delay: 4900, size: 20, half: 13 },
];

// Small dots that keep travelling along the side arrows
const flows = [
  { d: "M34 590 V122", dur: "3s" },
  { d: "M350 634 H62 V262", dur: "4.5s" },
  { d: "M550 634 H852 V262", dur: "4.5s" },
  { d: "M880 120 V565", dur: "3s" },
];

const labels = [
  { text: "Filtration of Structural Design & Drawings", x: 8, y: 398, rotate: -90 },
  { text: "Distribution of Works", x: 902, y: 235, rotate: 90 },
];

const arrowPoints = ({ x, y, dir, size = 9, half = 5 }) => {
  switch (dir) {
    case "down":
      return `${x},${y} ${x - half},${y - size} ${x + half},${y - size}`;
    case "up":
      return `${x},${y} ${x - half},${y + size} ${x + half},${y + size}`;
    case "left":
      return `${x},${y} ${x + size},${y - half} ${x + size},${y + half}`;
    default:
      return `${x},${y} ${x - size},${y - half} ${x - size},${y + half}`;
  }
};

const styles = `
  .org-node, .org-head, .org-side, .org-dot { opacity: 0; }
  .org-line { stroke-dasharray: 1; stroke-dashoffset: 1; }

  .org-play .org-node { animation: org-pop .55s cubic-bezier(.2,.8,.2,1) var(--d, 0ms) forwards; }
  .org-play .org-head,
  .org-play .org-side,
  .org-play .org-dot { animation: org-fade .4s ease-out var(--d, 0ms) forwards; }
  .org-play .org-line { animation: org-draw var(--t, 500ms) ease-in-out var(--d, 0ms) forwards; }

  @keyframes org-pop  { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  @keyframes org-fade { to { opacity: 1; } }
  @keyframes org-draw { to { stroke-dashoffset: 0; } }

  /* People who turned off motion in their system see the finished chart */
  @media (prefers-reduced-motion: reduce) {
    .org-node, .org-head, .org-side { opacity: 1; animation: none !important; }
    .org-line { stroke-dashoffset: 0; animation: none !important; }
    .org-dot { display: none; }
  }
`;

const Node = ({ x, y, w, h, lines: text, delay }) => {
  const cx = x + w / 2;
  const cy = y + h / 2;

  return (
    <g className="org-node" style={{ "--d": `${delay}ms` }}>
      <rect x={x} y={y} width={w} height={h} rx="10" className={BOX_CLASS} />
      <text textAnchor="middle" className="fill-body font-semibold" style={{ fontSize: 15 }}>
        {text.map((line, i) => (
          <tspan
            key={line}
            x={cx}
            y={cy + (i - (text.length - 1) / 2) * 18}
            dominantBaseline="central"
          >
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
};

const OrgChart = () => {
  const wrapRef = useRef(null);
  const scrollRef = useRef(null);
  const [play, setPlay] = useState(false);

  // On phones the chart is wider than the screen: start with the middle in view
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  // Start the animation when the chart scrolls into view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setPlay(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Removing the class and adding it back restarts every animation
  const replay = () => {
    setPlay(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPlay(true)));
  };

  return (
    <div ref={wrapRef}>
      <style>{styles}</style>

      {/* The chart scrolls sideways on phones and fits the page on larger screens */}
      <div ref={scrollRef} className="overflow-x-auto pb-2">
        <svg
          viewBox="-10 0 920 690"
          role="img"
          aria-labelledby="org-title org-desc"
          className={`mx-auto h-auto w-full min-w-[760px] max-w-4xl md:min-w-0 ${
            play ? "org-play" : ""
          }`}
        >
          <title id="org-title">Organisation structure</title>
          <desc id="org-desc">
            The Managing Partner leads two divisions: Structure Design and Steel
            Detailing. Administrative staff connect to both divisions. Structural
            design and drawings are filtered upward, and works are distributed
            downward.
          </desc>

          {/* Lines */}
          {lines.map(({ d, delay, dur, thick }) => (
            <path
              key={d}
              d={d}
              pathLength="1"
              className={`org-line fill-none stroke-footer ${thick ? "stroke-[6]" : "stroke-[2.5]"}`}
              style={{ "--d": `${delay}ms`, "--t": `${dur}ms` }}
            />
          ))}

          {/* Arrow tips */}
          {heads.map((head) => (
            <polygon
              key={`${head.x}-${head.y}`}
              points={arrowPoints(head)}
              className="org-head fill-footer"
              style={{ "--d": `${head.delay}ms` }}
            />
          ))}

          {/* Boxes */}
          {nodes.map(({ id, ...node }) => (
            <Node key={id} {...node} />
          ))}

          {/* Administrative staff icon */}
          <g className="org-node" style={{ "--d": "3800ms" }}>
            <circle cx="450" cy="590" r="15" className="fill-surface stroke-footer stroke-[1.5]" />
            <circle cx="450" cy="586" r="4" className="fill-footer" />
            <path d="M441 599 a9 8 0 0 1 18 0 Z" className="fill-footer" />
          </g>

          {/* Side labels */}
          {labels.map(({ text, x, y, rotate }) => (
            <g key={text} className="org-side" style={{ "--d": "4400ms" }}>
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${rotate} ${x} ${y})`}
                className="fill-muted"
                style={{ fontSize: 13 }}
              >
                {text}
              </text>
            </g>
          ))}

          {/* Dots travelling along the side arrows */}
          {flows.map(({ d, dur }) => (
            <circle
              key={d}
              r="4.5"
              className="org-dot fill-secondary"
              style={{ "--d": "5600ms" }}
            >
              <animateMotion dur={dur} repeatCount="indefinite" path={d} />
            </circle>
          ))}
        </svg>
      </div>

      <p className="mt-1 text-center text-xs text-muted md:hidden">
        Swipe sideways to see the full chart
      </p>

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={replay}
          className="cursor-pointer text-sm font-medium text-primary hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
        >
          Replay animation
        </button>
      </div>
    </div>
  );
};

export default OrgChart;