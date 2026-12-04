import { Link } from "react-router-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FaBuilding,
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaEye,
  FaHome,
  FaIndustry,
  FaMapMarkerAlt,
  FaMonument,
  FaPhoneAlt,
  FaRoad,
  FaSearch,
  FaTimes,
  FaTrain,
} from "react-icons/fa";

// ==========================================
// CONFIGURATION
// ==========================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const PROJECT_API = `${API_URL}/api/projects/website`;

// 12 divides evenly into 2, 3 and 4 columns, so the last row is never ragged.
const PAGE_SIZE = 12;

// Popup open/close animation length (ms). Keep in sync with duration-300 below.
const MODAL_ANIMATION_MS = 280;

// Keep these aligned with your backend project categories.
const categories = [
  "All",
  "Statues",
  "Industrial & Energy",
  "Railway",
  "Commercial",
  "Residential",
  "Infrastructure",
];

// ==========================================
// CATEGORY ICONS
// ==========================================

const categoryIcons = {
  Statues: FaMonument,
  "Industrial & Energy": FaIndustry,
  Railway: FaTrain,
  Commercial: FaBuilding,
  Residential: FaHome,
  Infrastructure: FaRoad,
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

// ==========================================
// HELPERS
// ==========================================

const getImageUrl = (image) => {
  if (!image) return "";

  if (typeof image === "string") return image;

  return image.url || "";
};

const getLocation = (location) => {
  if (!location) return "";

  if (typeof location === "string") return location;

  return [
    location.address,
    location.city,
    location.state,
    location.country,
  ]
    .filter(Boolean)
    .join(", ");
};

const getSpecs = (specs) => {
  if (!specs) return [];

  if (Array.isArray(specs)) {
    return specs.filter(
      (item) => item?.label && item?.value !== undefined
    );
  }

  if (typeof specs === "object") {
    return Object.entries(specs)
      .filter(([, value]) => value !== undefined && value !== null && value !== "")
      .map(([label, value]) => ({
        label,
        value:
          typeof value === "object"
            ? JSON.stringify(value)
            : String(value),
      }));
  }

  return [];
};

// Cover image first, then the rest, without duplicates.
const getGalleryUrls = (coverImage, images) => {
  const urls = [];

  [coverImage, ...(Array.isArray(images) ? images : [])].forEach((image) => {
    const src = getImageUrl(image);
    if (src && !urls.includes(src)) urls.push(src);
  });

  return urls;
};

// ==========================================
// PROJECT IMAGE
// ==========================================

const ProjectImage = ({ src, alt, category }) => {
  const [failed, setFailed] = useState(false);

  const Icon = categoryIcons[category] || FaBuilding;

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-background text-primary/30">
        <Icon className="size-12" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
    />
  );
};

// ==========================================
// PROJECT CARD (compact — opens popup)
// ==========================================

const ProjectCard = ({ project, onOpen }) => {
  const { _id, name, category, location, status, coverImage } = project;

  const image = getImageUrl(coverImage);
  const projectLocation = getLocation(location);

  return (
    <button
      type="button"
      onClick={() => onOpen(_id)}
      aria-label={`View details of ${name}`}
      className={`group flex w-full cursor-pointer flex-col overflow-hidden border border-border bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
    >
      {/* IMAGE */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
        <ProjectImage src={image} alt="" category={category} />

        {category && (
          <span className="absolute top-2 left-2 max-w-[80%] truncate bg-surface px-2 py-1 text-[11px] font-semibold text-primary">
            {category}
          </span>
        )}

        {status && (
          <span className="absolute top-2 right-2 hidden bg-secondary px-2 py-1 text-[11px] font-semibold text-footer sm:block">
            {status}
          </span>
        )}

        {/* HOVER HINT */}
        <div className="absolute inset-0 flex items-center justify-center bg-footer/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="flex items-center gap-2 bg-surface px-3 py-2 text-xs font-semibold text-primary">
            <FaEye className="size-3.5" aria-hidden="true" />
            View details
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-heading">
          {name}
        </h3>

        {projectLocation && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <FaMapMarkerAlt
              className="size-3 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="truncate">{projectLocation}</span>
          </p>
        )}
      </div>
    </button>
  );
};

// ==========================================
// LOADING SKELETON
// ==========================================

const ProjectSkeleton = () => (
  <div className="overflow-hidden border border-border bg-surface">
    <div className="aspect-[4/3] animate-pulse bg-border" />

    <div className="space-y-2 p-3">
      <div className="h-4 w-3/4 animate-pulse bg-border" />
      <div className="h-3 w-1/2 animate-pulse bg-border" />
    </div>
  </div>
);

// ==========================================
// PROJECT DETAILS (content inside popup)
// ==========================================

const ProjectDetails = ({ project, titleId }) => {
  const {
    _id,
    name,
    category,
    description,
    structureType,
    location,
    specs,
    services,
    status,
    coverImage,
    images,
  } = project;

  const [activeIndex, setActiveIndex] = useState(0);
  const [entered, setEntered] = useState(false);

  // Soft fade/slide-in every time a project's details appear.
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 20);
    return () => clearTimeout(timer);
  }, []);

  const gallery = useMemo(
    () => getGalleryUrls(coverImage, images),
    [coverImage, images]
  );

  const projectLocation = getLocation(location);
  const projectSpecs = getSpecs(specs);
  const hasServices = Array.isArray(services) && services.length > 0;

  const enquirySubject = encodeURIComponent(`Enquiry: ${name}`);

  return (
    <div className="lg:grid lg:grid-cols-2">
      {/* GALLERY */}
      <div
        className={`bg-background p-4 transition-opacity duration-500 motion-reduce:transition-none lg:p-6 ${
          entered ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="aspect-[4/3] overflow-hidden bg-surface">
          <ProjectImage
            key={gallery[activeIndex] || "empty"}
            src={gallery[activeIndex]}
            alt={name}
            category={category}
          />
        </div>

        {gallery.length > 1 && (
          <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {gallery.map((src, index) => (
              <li key={src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show photo ${index + 1} of ${gallery.length}`}
                  aria-current={index === activeIndex}
                  className={`block size-16 cursor-pointer overflow-hidden border-2 transition-opacity sm:size-20 ${focusRing} ${
                    index === activeIndex
                      ? "border-primary opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* INFO */}
      <div
        className={`p-5 transition-all duration-500 delay-75 motion-reduce:transition-none lg:p-8 ${
          entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div className="flex flex-wrap gap-2">
          {category && (
            <span className="bg-background px-3 py-1 text-xs font-semibold text-primary">
              {category}
            </span>
          )}

          {status && (
            <span className="bg-secondary px-3 py-1 text-xs font-semibold text-footer">
              {status}
            </span>
          )}
        </div>

        <h2
          id={titleId}
          className="mt-4 text-2xl font-bold text-heading sm:text-3xl"
        >
          {name}
        </h2>

        {structureType && (
          <p className="mt-2 text-sm font-semibold text-secondary">
            {structureType}
          </p>
        )}

        {projectLocation && (
          <p className="mt-3 flex items-start gap-2 text-sm text-muted">
            <FaMapMarkerAlt
              className="mt-0.5 size-3.5 shrink-0 text-primary"
              aria-hidden="true"
            />
            {projectLocation}
          </p>
        )}

        {description && (
          <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-body">
            {description}
          </p>
        )}

        {projectSpecs.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5">
            {projectSpecs.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="text-sm font-semibold text-heading">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {hasServices && (
          <div className="mt-6 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-heading">
              Services provided
            </h3>

            <ul className="mt-3 flex flex-wrap gap-2">
              {services.map((service, index) => (
                <li
                  key={`${service}-${index}`}
                  className="bg-background px-3 py-1.5 text-xs text-body"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ACTIONS */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to={`/projects/${_id}`}
            className={`inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-footer ${focusRing}`}
          >
            Open full project page
          </Link>

          <a
            href={`mailto:tectoniceng@outlook.com?subject=${enquirySubject}`}
            className={`inline-flex items-center justify-center gap-2 border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-surface ${focusRing}`}
          >
            <FaEnvelope className="size-4" aria-hidden="true" />
            Enquire about this project
          </a>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// PROJECT MODAL (animated popup shell)
// ==========================================

const ProjectModal = ({
  project,
  position,
  count,
  onClose,
  onPrev,
  onNext,
}) => {
  const [visible, setVisible] = useState(false);
  const closeTimer = useRef(null);

  const titleId = "project-modal-title";

  // Open: mount hidden, then flip to visible so the CSS transition runs.
  // Also lock page scroll and give focus back to the card on unmount.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const openTimer = setTimeout(() => setVisible(true), 20);

    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer.current);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, []);

  // Close: play the exit animation first, then tell the parent to unmount.
  const handleClose = useCallback(() => {
    setVisible(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, MODAL_ANIMATION_MS);
  }, [onClose]);

  // Keyboard: Esc closes, arrows move between projects.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft" && onPrev) onPrev();
      if (event.key === "ArrowRight" && onNext) onNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose, onPrev, onNext]);

  const navButton = `flex size-10 cursor-pointer items-center justify-center border border-border text-primary transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent ${focusRing}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* BACKDROP */}
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-footer/80 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* PANEL */}
      <div
        className={`relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-surface shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-8 scale-95 opacity-0"
        }`}
      >
        {/* TOP BAR */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
          <p className="text-sm text-muted" aria-live="polite">
            Project {position} of {count}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev || undefined}
              disabled={!onPrev}
              aria-label="Previous project"
              className={navButton}
            >
              <FaChevronLeft className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNext || undefined}
              disabled={!onNext}
              aria-label="Next project"
              className={navButton}
            >
              <FaChevronRight className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              autoFocus
              onClick={handleClose}
              aria-label="Close project details"
              className={`flex size-10 cursor-pointer items-center justify-center bg-primary text-surface transition-colors hover:bg-footer ${focusRing}`}
            >
              <FaTimes className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* SCROLLABLE BODY — keyed so details re-animate when switching projects */}
        <div className="overflow-y-auto">
          <ProjectDetails
            key={project._id}
            project={project}
            titleId={titleId}
          />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MAIN PROJECTS PAGE
// ==========================================

const Projects = () => {
  // ========================================
  // STATES
  // ========================================

  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("All");

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [selectedId, setSelectedId] = useState(null);

  // ========================================
  // DEBOUNCE SEARCH
  // ========================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  // ========================================
  // FETCH PROJECTS
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      setError("");

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(PAGE_SIZE),
        });

        if (category !== "All") {
          params.set("category", category);
        }

        if (debouncedQuery) {
          params.set("search", debouncedQuery);
        }

        const response = await fetch(
          `${PROJECT_API}?${params.toString()}`,
          {
            method: "GET",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch projects.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Something went wrong."
          );
        }

        const newProjects = result.data || [];

        setProjects((previous) =>
          page === 1
            ? newProjects
            : [
                ...previous,
                ...newProjects.filter(
                  (item) =>
                    !previous.some(
                      (existing) => existing._id === item._id
                    )
                ),
              ]
        );

        setTotal(result.total || 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Projects API Error:", err);
          setError(err.message || "Failed to load projects.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    };

    fetchProjects();

    return () => controller.abort();
  }, [category, debouncedQuery, page, reloadKey]);

  // ========================================
  // FILTER HANDLERS
  // ========================================

  const changeCategory = (nextCategory) => {
    setCategory(nextCategory);
    setPage(1);
    setProjects([]);
  };

  const changeSearch = (value) => {
    setQuery(value);
    setPage(1);
    setProjects([]);
  };

  const resetFilters = () => {
    setCategory("All");
    setQuery("");
    setDebouncedQuery("");
    setPage(1);
    setProjects([]);
  };

  const retry = () => {
    setPage(1);
    setProjects([]);
    setReloadKey((previous) => previous + 1);
  };

  // ========================================
  // POPUP HANDLERS
  // ========================================

  const selectedIndex = projects.findIndex(
    (project) => project._id === selectedId
  );
  const selectedProject =
    selectedIndex >= 0 ? projects[selectedIndex] : null;

  const openProject = useCallback((id) => setSelectedId(id), []);
  const closeProject = useCallback(() => setSelectedId(null), []);

  const showPrev =
    selectedIndex > 0
      ? () => setSelectedId(projects[selectedIndex - 1]._id)
      : null;

  const showNext =
    selectedIndex >= 0 && selectedIndex < projects.length - 1
      ? () => setSelectedId(projects[selectedIndex + 1]._id)
      : null;

  // ========================================
  // LOAD MORE
  // ========================================

  const hasMore = projects.length < total;

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      setPage((previous) => previous + 1);
    }
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <main>
      {/* ================================== */}
      {/* HERO */}
      {/* ================================== */}

      <header className="bg-primary py-16 text-surface sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Our Work
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl">
            OUR PROJECTS
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-surface/90">
            A diverse portfolio of complex structures delivered
            across India and Africa.
          </p>

          <p className="mt-4 text-sm text-surface/75">
            {total} projects available on our website.
          </p>
        </div>
      </header>

      {/* ================================== */}
      {/* PROJECTS */}
      {/* ================================== */}

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* FILTERS + SEARCH */}

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            {/* CATEGORY FILTER */}

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((item) => {
                const isActive = item === category;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => changeCategory(item)}
                    className={`cursor-pointer border px-4 py-2 text-sm font-medium transition-colors ${focusRing} ${
                      isActive
                        ? "border-primary bg-primary text-surface"
                        : "border-border bg-surface text-body hover:border-primary hover:text-primary"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            {/* SEARCH */}

            <div className="relative w-full lg:max-w-xs">
              <label
                htmlFor="project-search"
                className="sr-only"
              >
                Search projects
              </label>

              <FaSearch
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />

              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) =>
                  changeSearch(event.target.value)
                }
                placeholder="Search projects..."
                className="w-full border border-border bg-surface py-3 pr-3 pl-10 text-sm text-body outline-none transition-colors placeholder:text-muted focus:border-primary"
              />
            </div>
          </div>

          {/* PROJECT COUNT */}

          <div className="mt-8 flex items-center justify-between border-b border-border pb-4">
            <p
              className="text-sm text-muted"
              aria-live="polite"
            >
              Showing {projects.length} of {total} projects
            </p>

            {(category !== "All" || query) && (
              <button
                type="button"
                onClick={resetFilters}
                className={`cursor-pointer text-sm font-semibold text-primary hover:text-secondary ${focusRing}`}
              >
                Clear filters
              </button>
            )}
          </div>

          {/* ERROR */}

          {error && (
            <div className="mt-8 border border-red-200 bg-red-50 p-6 text-center">
              <p className="text-sm text-red-700">{error}</p>

              <button
                type="button"
                onClick={retry}
                className="mt-3 cursor-pointer text-sm font-semibold text-primary underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* LOADING */}

          {loading && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <ProjectSkeleton key={index} />
              ))}
            </div>
          )}

          {/* PROJECT GRID (compact — more projects per screen) */}

          {!loading && !error && projects.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {projects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onOpen={openProject}
                />
              ))}
            </div>
          )}

          {/* EMPTY STATE */}

          {!loading && !error && projects.length === 0 && (
            <div className="mt-8 border border-border bg-surface px-6 py-16 text-center">
              <FaBuilding className="mx-auto size-12 text-primary/30" />

              <h3 className="mt-5 text-xl font-semibold text-heading">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-muted">
                No projects match your search or selected category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className={`mt-5 cursor-pointer bg-primary px-5 py-3 text-sm font-semibold text-surface hover:bg-footer ${focusRing}`}
              >
                View all projects
              </button>
            </div>
          )}

          {/* LOAD MORE */}

          {!loading && !error && hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className={`cursor-pointer border border-primary px-8 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-surface disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
              >
                {loadingMore
                  ? "Loading..."
                  : `Show More Projects (${total - projects.length} left)`}
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ================================== */}
      {/* CONTACT CTA */}
      {/* ================================== */}

      <section className="bg-primary py-14 text-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Have a structure to design or detail?
            </h2>

            <p className="mt-2 text-surface/80">
              Share your requirements and our team will get back to you.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:tectoniceng@outlook.com"
              className={`flex items-center gap-2 bg-secondary px-5 py-3 text-sm font-semibold text-footer hover:bg-surface ${focusRing}`}
            >
              <FaEnvelope className="size-4" />
              Email us
            </a>

            <a
              href="tel:+918800683542"
              className={`flex items-center gap-2 border border-surface px-5 py-3 text-sm font-semibold text-surface hover:bg-surface hover:text-primary ${focusRing}`}
            >
              <FaPhoneAlt className="size-4" />
              +91 8800683542
            </a>
          </div>
        </div>
      </section>

      {/* PROJECT DETAILS POPUP */}

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          position={selectedIndex + 1}
          count={projects.length}
          onClose={closeProject}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </main>
  );
};

export default Projects;