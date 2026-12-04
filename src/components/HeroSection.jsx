import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { heroSectionImages } from "../assets/heroSectionImages/assets";
import "./HeroSection.css";

const PROJECTS_PAGE = "/projects"; // adjust if your Projects page uses another path
const BUTTON_TEXT = "View Project";
const TYPING_SPEED = 25; // ms per character of the description
const READ_TIME = 4000; // ms the full sentence stays before the next slide
const SWIPE_DISTANCE = 50; // px

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ==========================================
// SLIDES — data from the Company Profile 2026
// One slide = one background image + the project shown on top of it.
// `position` (optional) moves the photo's focus, e.g. "center top" for a
// tall statue, so the important part is never cropped.
// `searchTerm` opens the Projects page with that project already searched.
// ==========================================
const heroSlides = [
  {
    image: heroSectionImages.img1,
    position: "center top",
    name: "Dr. Babasaheb Ambedkar Statue, Mumbai",
    category: "Landmark Statue · Ongoing",
    title: "Dr. Babasaheb Ambedkar Statue,",
    highlight: "351 ft in Mumbai.",
    description:
      "A 351 ft concrete and steel statue in Mumbai, Maharashtra, now under way. Our team is preparing its structural connection design and fabrication detail drawings.",
    facts: [
      { label: "Height", value: "351 ft" },
      { label: "Location", value: "Mumbai, Maharashtra" },
      { label: "Client", value: "Ram Sutar Fine Art Pvt. Ltd." },
    ],
    scope: "Structural connection design and fabrication detail drawings",
    searchTerm: "Ambedkar",
  },
  {
    image: heroSectionImages.img2,
    name: "Technological Park, Cape Verde",
    category: "International · Commercial",
    title: "Technological Park,",
    highlight: "Cape Verde, Africa.",
    description:
      "Five composite building structures of unique shape in Cape Verde, Africa, housing a data centre, an incubation centre and a business centre.",
    facts: [
      { label: "Buildings", value: "5 composite" },
      { label: "Location", value: "Cape Verde, Africa" },
      { label: "Client", value: "NOSI" },
    ],
    // TODO: the profile does not state the exact scope here. Confirm with the client.
    scope: "Structural engineering of composite building structures",
    searchTerm: "Technological Park",
  },
  {
    image: heroSectionImages.img3,
    position: "center top",
    name: "Lachit Borphukan Statue, Jorhat",
    category: "Landmark Statue",
    title: "Lachit Borphukan Statue,",
    highlight: "125 ft in Jorhat.",
    description:
      "A 125 ft concrete and steel statue in Jorhat, Assam, with its structural connection design and fabrication detail drawings prepared by our team.",
    facts: [
      { label: "Height", value: "125 ft" },
      { label: "Location", value: "Jorhat, Assam" },
      { label: "Client", value: "Ram Sutar Fine Art Pvt. Ltd." },
    ],
    scope: "Structural connection design and fabrication detail drawings",
    searchTerm: "Lachit",
  },
  {
    image: heroSectionImages.img4,
    name: "Khurja Super Thermal Power Project",
    category: "Industrial & Energy",
    title: "Khurja Super Thermal",
    highlight: "Power Project.",
    description:
      "Structural connection design and fabrication detail drawings for the CWPH and RWPH units at the Khurja Super Thermal Power Project.",
    facts: [
      { label: "Client", value: "THDCIL" },
      { label: "Units", value: "CWPH and RWPH" },
    ],
    scope: "Structural connection design and fabrication detail drawings",
    searchTerm: "Khurja",
  },
  {
    image: heroSectionImages.img5,
    name: "Platinum Greens, Patna",
    category: "Residential",
    title: "Platinum Greens,",
    highlight: "Luxury Apartments.",
    description:
      "High-end luxury apartments in Patna, Bihar, designed by our structural team for Melage Studio.",
    facts: [
      { label: "Location", value: "Patna, Bihar" },
      { label: "Client", value: "Melage Studio" },
      { label: "Type", value: "Luxury apartments" },
    ],
    // TODO: the profile does not state the exact scope here. Confirm with the client.
    scope: "Structural design",
    searchTerm: "Platinum Greens",
  },
];

// Each slide stays until its sentence is fully typed, plus reading time.
const slideDuration = (slide) => slide.description.length * TYPING_SPEED + READ_TIME;

// ==========================================
// COMPONENTS
// ==========================================

// Types the sentence out letter by letter. A hidden full copy reserves the
// space so the layout never jumps, and screen readers get the whole sentence.
const TypedText = ({ text }) => {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0));
  const done = count >= text.length;

  useEffect(() => {
    if (done) return undefined;
    const timer = setTimeout(() => setCount((value) => value + 1), TYPING_SPEED);
    return () => clearTimeout(timer);
  }, [count, done]);

  return (
    <p className="hero-description">
      <span className="hero-description-ghost" aria-hidden="true">
        {text}
      </span>
      <span className="hero-description-typed" aria-hidden="true">
        {text.slice(0, count)}
        <span className={`hero-caret ${done ? "hero-caret-done" : ""}`} />
      </span>
      <span className="hero-sr-only">{text}</span>
    </p>
  );
};

// Hero text for the current slide
const HeroContent = memo(function HeroContent({ slide, onPauseChange }) {
  return (
    <div
      className="hero-content"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
      onFocus={() => onPauseChange(true)}
      onBlur={() => onPauseChange(false)}
    >
      <p className="hero-eyebrow">Projects</p>

      {/* key restarts the enter animation and the typing on every slide */}
      <div key={slide.searchTerm} className="hero-text-animation">
        <p className="hero-category">{slide.category}</p>

        <h1 className="hero-title">
          {slide.title}
          <span className="hero-highlight">{slide.highlight}</span>
        </h1>

        <TypedText text={slide.description} />

        <dl className="hero-facts">
          {slide.facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="hero-fact-label">{label}</dt>
              <dd className="hero-fact-value">{value}</dd>
            </div>
          ))}
          <div className="hero-fact-wide">
            <dt className="hero-fact-label">Scope</dt>
            <dd className="hero-fact-value">{slide.scope}</dd>
          </div>
        </dl>

        <Link
          to={`${PROJECTS_PAGE}?search=${encodeURIComponent(slide.searchTerm)}`}
          className="hero-button"
        >
          {BUTTON_TEXT}
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
});

// Background images, arrows and dots
const BackgroundSlider = memo(function BackgroundSlider({
  current,
  onPrevious,
  onNext,
  onSelect,
}) {
  return (
    <>
      {heroSlides.map(({ image, position, name, searchTerm }, index) => (
        <img
          key={searchTerm}
          src={image}
          alt={current === index ? name : ""}
          aria-hidden={current === index ? undefined : "true"}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          draggable="false"
          style={position ? { objectPosition: position } : undefined}
          className={`hero-background ${current === index ? "hero-background-active" : ""}`}
        />
      ))}

      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous project"
        className="hero-arrow hero-arrow-left"
      >
        <FaChevronLeft aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next project"
        className="hero-arrow hero-arrow-right"
      >
        <FaChevronRight aria-hidden="true" />
      </button>

      <div className="hero-indicators">
        {heroSlides.map(({ name, searchTerm }, index) => (
          <button
            key={searchTerm}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Show project ${index + 1}: ${name}`}
            aria-current={current === index ? "true" : undefined}
            className={`hero-indicator ${current === index ? "hero-indicator-active" : ""}`}
          />
        ))}
      </div>
    </>
  );
});

// ==========================================
// HERO
// ==========================================
const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  // One timer for image and text. It restarts after every change, so a
  // clicked arrow or dot gives the new slide its full time.
  useEffect(() => {
    if (paused) return undefined; // stop while the visitor is reading

    const timer = setTimeout(nextSlide, slideDuration(heroSlides[current]));
    return () => clearTimeout(timer);
  }, [current, paused, nextSlide]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const distance = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(distance) < SWIPE_DISTANCE) return;

    if (distance > 0) nextSlide();
    else prevSlide();
  };

  return (
    <section
      className="hero-section"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <BackgroundSlider
        current={current}
        onPrevious={prevSlide}
        onNext={nextSlide}
        onSelect={setCurrent}
      />

      {/* Shade only behind the text; the rest of the photo stays clear */}
      <div className="hero-overlay" aria-hidden="true" />

      <HeroContent slide={heroSlides[current]} onPauseChange={setPaused} />
    </section>
  );
};

export default HeroSection;