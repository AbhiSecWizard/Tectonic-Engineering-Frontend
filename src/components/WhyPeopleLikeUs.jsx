import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import {
  FaBuilding,
  FaClipboardCheck,
  FaLightbulb,
  FaSearch,
  FaRupeeSign,
  FaListAlt,
  FaPencilRuler,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import Title from "./Title";

// Swiper styles. Import them once, here or in main.jsx.
import "swiper/css";
import "swiper/css/pagination";

// The 7 services listed in the company profile.
// href points to the matching service section on the Services page.
const services = [
  {
    id: "design-drafting",
    title: "Structural Design & Drafting",
    icon: FaBuilding,
    description:
      "For a wide range of sectors like High Rise Residential Buildings, Industrial Sheds, PEB structures, Hospitals & medical facilities, Railway structures, Sports Facilities, Gigantic Concrete and Steel Statues, Earth / Liquid Retention Structures, Sewage Treatment Plants, Hoarding Design, Machine Foundations, etc.",
    href: "#structural-design-drafting",
  },
  {
    id: "peer-review",
    title: "Structural Peer Review",
    icon: FaClipboardCheck,
    description:
      "Independent proof checking of structural design and drawings, so errors are caught before construction begins.",
    href: "#peer-review-value-engineering",
  },
  {
    id: "value-engineering",
    title: "Value Engineering",
    icon: FaLightbulb,
    description:
      "Cost-effective alternatives and innovative solutions that reduce project cost without compromising quality.",
    href: "#peer-review-value-engineering",
  },
  {
    id: "structural-audit",
    title: "Structural Audit",
    icon: FaSearch,
    description:
      "Strength assessment and rehabilitation of distressed buildings, with repair and retrofitting of existing structures.",
    href: "#structural-audit-repair",
  },
  {
    id: "cost-optimisation",
    title: "Cost Optimisation",
    icon: FaRupeeSign,
    description:
      "Optimising structural systems to reduce material and construction cost while keeping the structure safe and functional.",
    href: "#peer-review-value-engineering",
  },
  {
    id: "boq-bbs",
    title: "BOQ & Bar Bending Schedule",
    icon: FaListAlt,
    description:
      "Bill of quantities and bar bending schedules prepared from the structural design for estimating and site work.",
    href: "#structural-design-drafting",
  },
  {
    id: "steel-detailing",
    title: "Structural Steel Detailing",
    icon: FaPencilRuler,
    description:
      "Fabrication drawings with CAM data, general arrangement drawings and connection design using Tekla Structures and IDEA StatiCa.",
    href: "#structural-steel-detailing",
  },
];

const arrowClass =
  "flex size-10 items-center justify-center rounded-full border border-primary text-primary transition-colors hover:bg-primary hover:text-surface disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-primary";

const WhyPeopleLikeUs = () => {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Title
          title="WHY PEOPLE LIKE US?"
          subtitle="Tectonic Engineering has been a trusted name in structural design and detailing since its inception in 2019"
        />

        {/* Previous / next buttons */}
        <div className="mt-8 flex justify-end gap-2">
          <button className={`why-prev ${arrowClass}`} aria-label="Previous service">
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button className={`why-next ${arrowClass}`} aria-label="Next service">
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          rewind
          pagination={{ clickable: true }}
          navigation={{ prevEl: ".why-prev", nextEl: ".why-next" }}
          style={{
            "--swiper-theme-color": "var(--color-primary)",
            "--swiper-pagination-bullet-inactive-color": "var(--color-muted)",
          }}
          className="mt-6 pb-12!"
        >
          {services.map(({ id, title, description, href, icon: Icon }) => (
            <SwiperSlide key={id} className="h-auto!">
              <article className="group flex h-full flex-col items-center bg-surface px-6 py-10 text-center">
                <span className="flex size-15 items-center justify-center rounded-full border border-primary text-primary transition-colors group-hover:bg-primary group-hover:text-surface">
                  <Icon className="size-6" aria-hidden="true" />
                </span>

                <h3 className="mt-6 text-lg font-semibold text-heading">
                  {title}
                </h3>

                {/* line-clamp-6 keeps long text from making one card taller than the rest */}
                <p className="mt-3 line-clamp-6 text-sm leading-relaxed text-muted">
                  {description}
                </p>

                <a
                  href={href}
                  className="mt-auto pt-5 text-sm font-medium text-primary hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
                >
                  Read More
                </a>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default WhyPeopleLikeUs;