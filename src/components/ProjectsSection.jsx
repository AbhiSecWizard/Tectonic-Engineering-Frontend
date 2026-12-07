import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBuilding, FaMapMarkerAlt } from "react-icons/fa";
import Title from "./Title";

/* ---------- API (same config as Projects.jsx / ProjectDetails.jsx) ---------- */
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const PROJECT_API = `${API_URL}/api/projects/website`;

// How many projects the home slider loads.
// 12 splits evenly into pages of 1, 2 and 3 cards, so no page is left half empty.
const HOME_PROJECT_LIMIT = 12;

/* ---------- Slider settings (change these to tune behaviour) ---------- */
const TRANSITION_MS = 500; // slide animation time
const AUTO_SCROLL_MS = 3500; // time between automatic slides
const GAP_PX = 24; // space between cards (matches Tailwind gap-6)
const MAX_DOTS = 12; // more pages than this -> show "3 / 27" instead of dots
// "all"        -> mouse wheel (up/down or left/right) moves the slider
// "horizontal" -> only horizontal wheel / trackpad / Shift+wheel moves it,
//                 normal vertical wheel keeps scrolling the page
const WHEEL_MODE = "all";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

/* ---------- Helpers ---------- */
const getImageUrl = (image) => {
  if (!image) return "";
  return typeof image === "string" ? image : image.url || "";
};

const getLocation = (location) => {
  if (!location) return "";
  if (typeof location === "string") return location;
  return [location.city, location.state, location.country]
    .filter(Boolean)
    .join(", ");
};

const getPerView = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const usePerView = () => {
  const [perView, setPerView] = useState(getPerView);
  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return perView;
};

const usePrefersReducedMotion = () => {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

const chunk = (list, size) => {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
};

const ArrowIcon = ({ direction }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
  </svg>
);

/* ---------- Card image (falls back to an icon if missing or broken) ---------- */
const CardImage = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-surface text-primary/30">
        <FaBuilding className="size-12" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
    />
  );
};

/* ---------- Card (links to the project's detail page) ---------- */
const ProjectCard = ({ project, focusable = true }) => {
  const { _id, name, category, status, structureType, description, location, coverImage } =
    project;

  const projectLocation = getLocation(location);

  return (
    <Link
      to={`/projects/${_id}`}
      tabIndex={focusable ? undefined : -1}
      draggable={false}
      className={`group flex h-full flex-col overflow-hidden border border-border bg-background transition-colors hover:border-primary ${focusRing}`}
    >
      {/* IMAGE */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
        <CardImage src={getImageUrl(coverImage)} alt="" />

        {category && (
          <span className="absolute top-2 left-2 max-w-[70%] truncate bg-surface px-2 py-1 text-xs font-semibold text-primary">
            {category}
          </span>
        )}

        {status && (
          <span className="absolute top-2 right-2 bg-secondary px-2 py-1 text-xs font-semibold text-footer">
            {status}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-2 text-lg font-semibold text-heading">
          {name}
        </h3>

        {structureType && (
          <p className="mt-1 text-sm font-semibold text-secondary">
            {structureType}
          </p>
        )}

        {projectLocation && (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
            <FaMapMarkerAlt
              className="size-3 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="truncate">{projectLocation}</span>
          </p>
        )}

        {description && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-body">
            {description}
          </p>
        )}

        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary transition-colors group-hover:text-secondary">
          View project
          <FaArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
};

/* ---------- Loading placeholder ---------- */
const CardSkeleton = () => (
  <div className="border border-border bg-background">
    <div className="aspect-[16/10] animate-pulse bg-border" />
    <div className="space-y-3 p-6">
      <div className="h-5 w-3/4 animate-pulse bg-border" />
      <div className="h-3 w-1/2 animate-pulse bg-border" />
      <div className="h-3 w-full animate-pulse bg-border" />
      <div className="h-3 w-5/6 animate-pulse bg-border" />
    </div>
  </div>
);

/* ---------- Infinite slider ---------- */
const Slider = ({ items, perView }) => {
  const pages = useMemo(() => chunk(items, perView), [items, perView]);
  const total = pages.length;

  const reduced = usePrefersReducedMotion();
  const duration = reduced ? 0 : TRANSITION_MS;

  // page: -1 = clone of last page, 0..total-1 = real pages, total = clone of first page
  const [page, setPage] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const viewportRef = useRef(null);
  const drag = useRef({ active: false, dragging: false, id: null, startX: 0, dx: 0 });
  // After a drag, the browser still fires a click. This stops it from opening a card.
  const suppressClick = useRef(false);

  const isSettled = (value) => value >= 0 && value < total;

  const move = useCallback(
    (delta) =>
      setPage((current) =>
        current < 0 || current >= total ? current : current + delta
      ),
    [total]
  );

  const goTo = (index) =>
    setPage((current) => (current < 0 || current >= total ? current : index));

  // Automatically advance slides; pause while hovered or being dragged.
  useEffect(() => {
    if (total < 2 || isHovered || dragging || reduced) return undefined;

    const timer = setInterval(() => move(1), AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [total, isHovered, dragging, reduced, move]);

  // After sliding onto a clone page, silently jump to the matching real page.
  useEffect(() => {
    if (isSettled(page)) return undefined;
    const timer = setTimeout(() => {
      setAnimate(false);
      setPage(page < 0 ? total - 1 : 0);
    }, duration + 30);
    return () => clearTimeout(timer);
  }, [page, total, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-enable the animation right after the silent jump has painted.
  useEffect(() => {
    if (animate) return undefined;
    let inner;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [animate]);

  // Mouse wheel / trackpad (native listener so we can call preventDefault).
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || total < 2) return undefined;

    let acc = 0;
    let lockedUntil = 0;
    let resetTimer;

    const onWheel = (event) => {
      const horizontalIntent =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
      if (WHEEL_MODE === "horizontal" && !horizontalIntent) return;

      event.preventDefault();
      const now = Date.now();
      if (now < lockedUntil) return;

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      acc += delta;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        acc = 0;
      }, 150);

      if (Math.abs(acc) >= 40) {
        move(acc > 0 ? 1 : -1);
        acc = 0;
        lockedUntil = now + duration + 300;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(resetTimer);
    };
  }, [total, move, duration]);

  // Mouse drag + touch swipe (pointer events).
  const onPointerDown = (event) => {
    if (total < 2 || !isSettled(page)) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = {
      active: true,
      dragging: false,
      id: event.pointerId,
      startX: event.clientX,
      dx: 0,
    };
  };

  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d.active || event.pointerId !== d.id) return;
    const dx = event.clientX - d.startX;
    if (!d.dragging) {
      if (Math.abs(dx) < 6) return;
      d.dragging = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    d.dx = dx;
    setDragX(dx);
  };

  const finishDrag = (event) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (!d.dragging) return;

    // A real drag happened: ignore the click that follows it.
    suppressClick.current = true;
    setTimeout(() => {
      suppressClick.current = false;
    }, 0);

    const width = viewportRef.current ? viewportRef.current.offsetWidth : 0;
    const threshold = Math.max(50, width * 0.12);
    const dx = d.dx;
    d.dragging = false;
    d.dx = 0;

    setDragging(false);
    setDragX(0);
    if (dx <= -threshold) move(1);
    else if (dx >= threshold) move(-1);

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event) => {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const onKeyDown = (event) => {
    if (total < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  /* Only one page worth of cards: plain grid, no slider controls. */
  if (total < 2) {
    return (
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    );
  }

  const activePage = page < 0 ? total - 1 : page >= total ? 0 : page;
  const track = [pages[total - 1], ...pages, pages[0]];
  const half = GAP_PX / 2;

  return (
    <div className="mt-10">
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        style={{
          touchAction: "pan-y",
          marginLeft: -half,
          marginRight: -half,
        }}
        className={`overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        <div
          className="flex"
          style={{
            transform: `translate3d(calc(${-(page + 1) * 100}% + ${dragX}px), 0, 0)`,
            transition:
              animate && !dragging
                ? `transform ${duration}ms cubic-bezier(0.22, 0.61, 0.36, 1)`
                : "none",
            willChange: "transform",
          }}
        >
          {track.map((group, index) => {
            const isClone = index === 0 || index === track.length - 1;
            // Only the visible page is reachable with Tab, so focus never
            // jumps into an off-screen card and scrolls the slider sideways.
            const isVisiblePage = !isClone && index - 1 === activePage;

            return (
              <div
                key={isClone ? `clone-${index}` : `page-${index - 1}`}
                aria-hidden={isClone || undefined}
                className="grid w-full shrink-0 items-stretch"
                style={{
                  gridTemplateColumns: `repeat(${perView}, minmax(0, 1fr))`,
                }}
              >
                {group.map((project) => (
                  <div
                    key={project._id}
                    className="h-full"
                    style={{ paddingLeft: half, paddingRight: half }}
                  >
                    <ProjectCard project={project} focusable={isVisiblePage} />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Page {activePage + 1} of {total}
      </p>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous projects"
          className="flex h-10 w-10 items-center justify-center border border-primary text-primary transition-colors hover:bg-primary hover:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <ArrowIcon direction="left" />
        </button>

        {total <= MAX_DOTS ? (
          <div className="flex flex-wrap items-center justify-center">
            {pages.map((_, index) => {
              const isActive = index === activePage;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Go to page ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group p-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-secondary"
                >
                  <span
                    className={`block h-2.5 transition-all ${
                      isActive
                        ? "w-6 bg-primary"
                        : "w-2.5 bg-border group-hover:bg-muted"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ) : (
          <p className="min-w-16 text-center text-sm font-medium text-body">
            {activePage + 1} / {total}
          </p>
        )}

        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next projects"
          className="flex h-10 w-10 items-center justify-center border border-primary text-primary transition-colors hover:bg-primary hover:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
};

/* ---------- Section ---------- */
const ProjectsSection = () => {
  const perView = usePerView();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // GET /api/projects/website?page=1&limit=12
  useEffect(() => {
    const controller = new AbortController();

    const loadProjects = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          page: "1",
          limit: String(HOME_PROJECT_LIMIT),
        });

        const response = await fetch(`${PROJECT_API}?${params.toString()}`, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load projects.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Something went wrong.");
        }

        const list = Array.isArray(result.data) ? result.data : [];
        // A card without an _id would link to a broken page, so skip it.
        setProjects(list.filter((item) => item && item._id));
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Home Projects Error:", err);
          setError(err.message || "Failed to load projects.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProjects();

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <section className="bg-surface py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Title
          title="OUR PROJECTS"
          subtitle="A diverse portfolio of complex structures delivered across India and Africa"
        />

        {/* LOADING */}
        {loading && (
          <div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
          >
            {Array.from({ length: perView }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="mt-10 border border-border bg-background p-8 text-center">
            <p className="text-sm text-body">{error}</p>
            <button
              type="button"
              onClick={() => setReloadKey((previous) => previous + 1)}
              className={`mt-4 cursor-pointer text-sm font-semibold text-primary underline ${focusRing}`}
            >
              Try again
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && projects.length === 0 && (
          <div className="mt-10 border border-border bg-background p-8 text-center">
            <p className="text-sm text-muted">
              No projects have been published yet.
            </p>
          </div>
        )}

        {/* SLIDER + LINK TO ALL PROJECTS */}
        {!loading && !error && projects.length > 0 && (
          <>
            <Slider key={perView} items={projects} perView={perView} />

            <div className="mt-10 text-center">
              <Link
                to="/projects"
                className={`inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-footer ${focusRing}`}
              >
                View all projects
                <FaArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;