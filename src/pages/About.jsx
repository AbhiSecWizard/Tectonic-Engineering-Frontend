import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaAward,
  FaBullseye,
  FaCalculator,
  FaCheck,
  FaDownload,
  FaExternalLinkAlt,
  FaFileAlt,
  FaFilePdf,
  FaHandshake,
  FaIdCard,
  FaSitemap,
  FaUsers,
} from "react-icons/fa";
import Title from "../components/Title";
import OrgChart from "../components/OrgChart";
import HowWeWorkSteps from "../components/HowWeWorkSteps";
import MobileSlider from "../components/MobileSlider";
import { Reveal, useInView } from "../components/Reveal";
// When their data is ready, import TeamSection / ClientsSection, render them
// below, and add their ids to INDEX.

// ==========================================
// STICKY OFFSET
// If your main Navbar is sticky/fixed, set its height once in your global CSS:
//   :root { --navbar-height: 64px; }
// The section index then sits just below it, and jumps land correctly.
// If the Navbar is not sticky, leave it unset (defaults to 0).
// ==========================================

// ==========================================
// COMPANY PROFILE PDF
// Put the PDF in your project's `public/` folder with this exact name.
// Anything in `public/` is served from the site root, so no import is needed.
// ==========================================
const PROFILE_FILE_NAME = "Tectonic-Engineering-Company-Profile-2026.pdf";
const PROFILE_PDF = `/${PROFILE_FILE_NAME}`;

// ==========================================
// DATA — taken from the Company Profile 2026
// ==========================================

const INDEX = [
  { id: "who-we-are", label: "Who we are" },
  { id: "journey", label: "Journey" },
  { id: "what-we-do", label: "What we do" },
  { id: "how-we-work", label: "How we work" },
  { id: "tools", label: "Tools" },
  { id: "culture", label: "Culture" },
  { id: "memberships", label: "Memberships" },
  { id: "structure", label: "Structure" },
  { id: "company-profile", label: "Company Profile" },
];

// TODO: confirm the spelling of the Managing Partner's name with the client.
const snapshot = [
  { label: "Legal name", value: "Tectonic Engineering Solution LLP" },
  { label: "Founded", value: "2019 as a proprietary firm; restructured as an LLP in 2025" },
  { label: "Office", value: "1006, Hemkunt Tower-6, Rajendra Place, New Delhi – 110008" },
  { label: "Team", value: "8 people" },
  { label: "Reach", value: "Projects across India and in Cape Verde, Africa" },
  { label: "Managing Partner", value: "Er. Subhankar Petal" },
];

const pillars = [
  {
    id: "approach",
    icon: FaHandshake,
    title: "Our Approach",
    text: "Tectonic Engineering approach every project being highly responsive to client needs, extremely flexible in our outlook and by unleashing the full force of our creativity – all while staying within the practical bounds of the project. Clients can rely on Tectonic Engineering to provide them with brilliant, but functional outcomes to make the project a success.",
  },
  {
    id: "vision",
    icon: FaBullseye,
    title: "Our Vision",
    text: "To Deepen Our Impact: We aspire to translate our current successes into even greater value, tackling the next generation of challenges with pioneering solutions and sustainable strategies.",
  },
];

// Remove any "Turnover" row if you do not want it public.
const journey = [
  {
    year: "2019",
    title: "Inception",
    rows: [
      ["Entity", "Tectonic Engineering (Proprietary Firm)"],
      ["Team", "3 people"],
      ["Turnover", "₹15.6 Lakhs"],
    ],
  },
  {
    year: "2021",
    title: "Project milestone",
    rows: [
      ["Projects", "Successfully completed 20 projects"],
      ["Turnover", "₹35 Lakhs"],
    ],
  },
  {
    year: "2023",
    title: "Financial & team expansion",
    rows: [
      ["Team", "Grew to 5 people"],
      ["Turnover", "Crossed ₹50 Lakhs"],
    ],
  },
  {
    year: "2025",
    title: "Formal restructuring",
    rows: [
      ["Entity", "Tectonic Engineering Solution LLP"],
      ["Team", "Expanded to 8 people"],
      ["Turnover", "₹85 Lakhs"],
    ],
  },
];

// Every item has a note. Notes follow the Company Profile 2026.
// Cost Optimisation and BOQ & BBS are listed by name only in the profile,
// so their notes describe the service in plain words (no new claims).
const serviceGroups = [
  {
    title: "Structural Design Consultancy",
    items: [
      {
        name: "Structural Design & Drafting",
        note: "Analysis and design in STAAD Pro, ETABS and SAFE, with drawings drafted in AutoCAD, for the sectors listed below.",
      },
      {
        name: "Structural Peer Review",
        note: "Proof checking of structural designs, along with value engineering.",
      },
      {
        name: "Value Engineering",
        note: "Cost-effective alternatives and innovative solutions without compromising quality.",
      },
      {
        name: "Structural Audit",
        note: "Strength assessment and rehabilitation of distressed buildings, repair and retrofitting.",
      },
      {
        name: "Cost Optimisation",
        note: "Efficient structural design that reduces material and construction cost, while staying within codal requirements.",
      },
      {
        name: "BOQ & Bar Bending Schedule",
        note: "Bill of quantities and bar bending schedules prepared from the structural drawings, for estimation and site execution.",
      },
    ],
  },
  {
    title: "Structural Steel Detailing",
    items: [
      {
        name: "Detail Fabrication Drawing",
        note: "CAM data for the manufacturing process and material supply, with detailed material lists.",
      },
      {
        name: "General Arrangement Drawing",
        note: "Prepared in advanced detailing software, Tekla and AutoCAD.",
      },
      {
        name: "Connection Design",
        note: "Using FEM in IDEA StatiCa, plus manual design calculation spreadsheets.",
      },
    ],
  },
];

const sectors = [
  "High-rise residential buildings",
  "Industrial sheds",
  "PEB structures",
  "Hospitals & medical facilities",
  "Railway structures",
  "Sports facilities",
  "Gigantic concrete & steel statues",
  "Earth & liquid retention structures",
  "Sewage treatment plants",
  "Hoardings",
  "Machine foundations",
];

const steps = [
  { title: "Formulate the scheme", text: "We formulate a structural scheme for the project." },
  { title: "Discuss in-house", text: "We discuss it in-house, and consult academicians if needed." },
  { title: "Get approval", text: "The proposed structural system goes to the architects or clients for approval." },
  { title: "Model in 3D", text: "We build a 3D structural model in design software, simulating how the structure behaves in an actual building." },
  { title: "Study the results", text: "We study the analysis results thoroughly, with special attention to codal requirements." },
  { title: "Issue design and details", text: "We issue the design and details within Indian Standards, and refer to international standards where the Indian ones are silent." },
];

const tools = [
  { title: "Design", items: ["STAAD Pro", "ETABS", "SAFE", "In-house worksheets"] },
  { title: "Drafting", items: ["AutoCAD"] },
  { title: "Steel Detailing", items: ["Tekla Structures", "AutoCAD"] },
  { title: "Connection Design", items: ["IDEA StatiCa", "Manual design calculation spreadsheets"] },
  {
    title: "Standards & References",
    items: [
      "Indian Standards",
      "International standards, where Indian ones are silent",
      "In-house library of national and international codes and books on Civil / Structural Engineering",
    ],
  },
];

// TODO: ISO 9001:2008 was withdrawn in 2018 (current version: ISO 9001:2015).
// Confirm with the client which wording to show.
const culture = [
  { icon: FaUsers, title: "Our team is our asset", text: "Tectonic Engineering works as a team, and our team members are our assets." },
  { icon: FaSitemap, title: "A well-defined hierarchy", text: "Our team works in a well-defined hierarchy system. See the organisation structure below." },
  { icon: FaFileAlt, title: "Everything is documented", text: "The company works on the guidelines of ISO 9001:2008, so each piece of information in the organisation is properly documented." },
  { icon: FaCalculator, title: "In-house worksheets", text: "Our past experience and research have produced a number of worksheets that speed up analysis and design." },
];

const memberships = [
  { icon: FaAward, kind: "Membership", name: "The Institution of Engineers", tag: "Chartered Engineer · C.E." },
  { icon: FaAward, kind: "Membership", name: "The Institution of Engineers", tag: "Member · M.I.E." },
  { icon: FaAward, kind: "Membership", name: "Indian Association of Structural Engineers", tag: "IAStructE" },
  { icon: FaIdCard, kind: "Licence", name: "Delhi Development Authority", tag: "DDA" },
  { icon: FaIdCard, kind: "Licence", name: "Municipal Corporation of Delhi", tag: "MCD" },
];

// The profile's own table of contents.
const profileContents = [
  { title: "About Us", text: "Who we are and what we stand for" },
  { title: "TE Culture", text: "What drives us forward and defines our goals" },
  { title: "Services Offer", text: "What we do and how we deliver value" },
  { title: "Memberships", text: "Organisations we are members of" },
  { title: "Organisation Structure", text: "Roles and responsibilities" },
  { title: "Company Growth Timeline", text: "Our journey since 2019" },
  { title: "Our Team", text: "The people behind our work" },
  { title: "Our Esteemed Clients", text: "Clients across government and private sectors" },
  { title: "List of Projects", text: "Complex structures delivered across India and Africa" },
  { title: "Project At a Glance", text: "Photos of delivered projects, from high-rise buildings to landmark statues" },
];

const profileDetails = [
  { label: "Format", value: "PDF" },
  { label: "Pages", value: "18" },
  { label: "Edition", value: "2026" },
];

// ==========================================
// SHARED STYLES + SMALL COMPONENTS
// ==========================================

const tones = { surface: "bg-surface", background: "bg-background" };
const cardOnSurface = "border border-border bg-background";
const cardOnBackground = "border border-border bg-surface";
const hoverLift =
  "transition duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-lg";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SectionHeading = ({ children }) => (
  <div>
    <h2 className="text-2xl font-bold text-heading">{children}</h2>
    <span className="mt-2 block h-0.5 w-16 bg-primary" aria-hidden="true" />
  </div>
);

// `id` is what the section index jumps to. The scroll margin leaves room for
// the Navbar (if sticky) plus the index bar (3.5rem).
const Section = ({ id, tone, title, subtitle, children }) => (
  <section
    id={id}
    className={`${tones[tone]} scroll-mt-[calc(var(--navbar-height,0px)+3.5rem)] py-14 sm:py-16`}
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {title && (
        <Reveal>
          <Title title={title} subtitle={subtitle} />
        </Reveal>
      )}
      <div className={title ? "mt-10 sm:mt-12" : undefined}>{children}</div>
    </div>
  </section>
);

// Sticky "On this page" bar: jump to a section, and it follows your scroll.
const SectionIndex = () => {
  const [active, setActive] = useState(INDEX[0].id);
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );

    INDEX.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keep the active pill centred in the strip (matters on phones).
  useEffect(() => {
    const bar = barRef.current;
    const pill = bar?.querySelector(`[data-id="${active}"]`);
    if (!bar || !pill) return;

    bar.scrollTo({
      left: pill.offsetLeft - (bar.clientWidth - pill.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [active]);

  // Real links (shareable, work without JS); JS just makes the jump smooth.
  const jumpTo = (event, id) => {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[var(--navbar-height,0px)] z-30 border-b border-border bg-surface/95 backdrop-blur"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul
          ref={barRef}
          className="relative flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {INDEX.map(({ id, label }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                data-id={id}
                onClick={(event) => jumpTo(event, id)}
                aria-current={active === id ? "location" : undefined}
                className={`block border px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                  active === id
                    ? "border-primary bg-primary text-surface"
                    : "border-border bg-background text-body hover:border-primary hover:text-primary"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

// Cards on a line that draws itself across on desktop; a slider on phones.
const JourneyTimeline = () => {
  const [ref, inView] = useInView(0.3);

  return (
    <div ref={ref} className="relative">
      <div className="absolute left-0 right-0 top-2 hidden h-0.5 bg-border lg:block" aria-hidden="true">
        <div
          className={`h-full origin-left bg-secondary transition-transform duration-[1600ms] ease-out motion-reduce:transition-none ${
            inView ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>

      <MobileSlider as="ol" label="Company journey" gridClassName="sm:grid-cols-2 lg:grid-cols-4">
        {journey.map(({ year, title, rows }) => (
          <div key={year} className="h-full">
            <span
              className="relative z-10 block size-4 rounded-full border-4 border-secondary bg-surface"
              aria-hidden="true"
            />
            <article className={`${cardOnSurface} ${hoverLift} mt-4 h-[calc(100%-2rem)] p-5`}>
              <p className="text-3xl font-extrabold text-primary">{year}</p>
              <h3 className="mt-1 font-bold text-heading">{title}</h3>
              <dl className="mt-4 space-y-3">
                {rows.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="text-sm font-medium text-body">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        ))}
      </MobileSlider>
    </div>
  );
};

// A brochure cover drawn with CSS (no image needed), with two pages
// peeking out behind it. On hover the pages fan out a little.
const BrochureCover = () => (
  <a
    href={PROFILE_PDF}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Open the Company Profile 2026 (PDF) in a new tab"
    className="group relative mx-auto block aspect-[3/4] w-full max-w-xs"
  >
    <span
      className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 border border-border bg-surface transition-transform duration-500 group-hover:translate-x-5 group-hover:rotate-6 motion-reduce:transition-none"
      aria-hidden="true"
    />
    <span
      className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 border border-border bg-background transition-transform duration-500 group-hover:translate-x-2.5 group-hover:rotate-3 motion-reduce:transition-none"
      aria-hidden="true"
    />
    <span className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-primary p-6 text-surface shadow-xl transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none">
      <span
        className="absolute -right-16 -top-16 size-40 rotate-45 bg-secondary/30"
        aria-hidden="true"
      />
      <span className="relative flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-surface/80">
        Tectonic Engineering
        <span>2026</span>
      </span>
      <span className="relative">
        <span className="block text-2xl font-extrabold leading-tight">
          Tectonic Engineering Solution LLP
        </span>
        <span className="mt-2 block text-lg font-semibold text-secondary">Company Profile</span>
      </span>
      <span className="relative border-t border-surface/25 pt-3 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-surface/80">
        Premier Structure Design &amp; Detailing Company
      </span>
    </span>
  </a>
);

// ==========================================
// PAGE
// ==========================================

const About = () => (
  <main>
    <header className="overflow-hidden bg-primary py-16 text-surface sm:py-20">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold sm:text-5xl">ABOUT US</h1>
        <p className="mt-4 text-xl text-surface/90">
          Premier Structure Design &amp; Detailing Company
        </p>
        <p className="mt-2 max-w-2xl text-surface/80">
          Based in Rajendra Place, New Delhi, delivering structural engineering
          across India and in Cape Verde, Africa.
        </p>
      </Reveal>
    </header>

    <SectionIndex />

    {/* WHO WE ARE */}
    <Section id="who-we-are" tone="surface">
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
        <Reveal from="left" className="lg:col-span-3">
          <SectionHeading>WHO WE ARE</SectionHeading>
          <div className="mt-8 space-y-5 leading-relaxed text-body">
            <p>
              Tectonic Engineering Solution LLP is a premier structural
              engineering consultancy, formally established in 2025 through the
              evolution of Tectonic Engineering, a proprietary firm operating
              since 2019. The change reflects our commitment to scaled
              operations, a formalised structure and long-term client
              partnerships.
            </p>
            <p>
              We have expertise in designing new buildings and industrial
              structures, and in evaluating, renovating and repairing existing
              ones. Our services rest on thorough investigation, analysis,
              design, economic considerations and functional requirements.
            </p>
            <p>
              We have worked for government and private clients, Public Works
              Departments, Development Authorities, and Public Sector
              Undertakings of the State and Central Governments in India. Our
              office has its own library of national and international codes
              and books on Civil / Structural Engineering.
            </p>
          </div>
        </Reveal>

        <Reveal from="right" delay={150} className="lg:col-span-2">
          <div className={`${cardOnSurface} p-6`}>
            <h3 className="text-lg font-semibold text-heading">Company at a glance</h3>
            <dl className="mt-4">
              {snapshot.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-3 gap-4 border-b border-border py-3 last:border-b-0"
                >
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="col-span-2 text-sm font-medium text-body">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 sm:mt-12">
        <MobileSlider label="Approach and vision" gridClassName="sm:grid-cols-2">
          {pillars.map(({ id, icon: Icon, title, text }) => (
            <article key={id} className={`${cardOnSurface} ${hoverLift} flex h-full gap-5 p-6 sm:p-8`}>
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-primary text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-heading">{title}</h3>
                <p className="mt-3 leading-relaxed text-body">{text}</p>
              </div>
            </article>
          ))}
        </MobileSlider>
      </div>
    </Section>

    {/* JOURNEY */}
    <Section
      id="journey"
      tone="background"
      title="OUR JOURNEY"
      subtitle="The business of the company is continuously growing."
    >
      <JourneyTimeline />
    </Section>

    {/* WHAT WE DO */}
    <Section
      id="what-we-do"
      tone="surface"
      title="WHAT WE DO"
      subtitle="We don't just sell services, we deliver solutions."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {serviceGroups.map(({ title, items }, index) => (
          <Reveal key={title} delay={index * 150}>
            <article className={`${cardOnSurface} h-full p-6 sm:p-8`}>
              <h3 className="text-xl font-semibold text-heading">{title}</h3>
              <ul className="mt-6 space-y-4">
                {items.map(({ name, note }) => (
                  <li key={name} className="flex gap-3">
                    <FaCheck className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-heading">{name}</p>
                      <p className="mt-0.5 text-sm text-muted">{note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 sm:mt-12">
        <Reveal>
          <h3 className="text-xl font-semibold text-heading">Sectors we design for</h3>
        </Reveal>
        <ul className="mt-5 flex flex-wrap gap-3">
          {sectors.map((sector, index) => (
            <li key={sector}>
              <Reveal delay={index * 50}>
                <span className="block border border-border bg-background px-4 py-2 text-sm text-body transition hover:-translate-y-0.5 hover:border-secondary">
                  {sector}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>

    {/* HOW WE WORK */}
    <Section
      id="how-we-work"
      tone="background"
      title="HOW WE WORK"
      subtitle="A clear process from the first scheme to the issued drawings"
    >
      <HowWeWorkSteps steps={steps} />
    </Section>

    {/* TOOLS */}
    <Section
      id="tools"
      tone="surface"
      title="TOOLS & RESOURCES"
      subtitle="The software, standards and references behind our work"
    >
      <MobileSlider label="Tools and resources" gridClassName="sm:grid-cols-2 lg:grid-cols-5">
        {tools.map(({ title, items }) => (
          <article key={title} className={`${cardOnSurface} ${hoverLift} h-full p-6`}>
            <h3 className="text-lg font-semibold text-heading">{title}</h3>
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-body">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </MobileSlider>
    </Section>

    {/* TE CULTURE */}
    <Section
      id="culture"
      tone="background"
      title="TE CULTURE"
      subtitle="A company's culture is the backbone of its success."
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
        <Reveal from="left" className="lg:col-span-2">
          <blockquote className="border-l-4 border-secondary pl-5 text-2xl font-bold leading-snug text-heading">
            We work because we love to work.
          </blockquote>
          <p className="mt-5 leading-relaxed text-body">
            The man who does not work for the love of work but only for monetary benefits is likely
to neither make money nor find much fun in life. We work because we love to work.
TECTONIC ENGINEERING works as a team, and our team members are our assets.
Tectonic Engineering team works in a well-defined hierarchy system.
          </p>
        </Reveal>

        <div className="lg:col-span-3">
          <MobileSlider label="Our culture" gridClassName="sm:grid-cols-2">
            {culture.map(({ icon: Icon, title, text }) => (
              <article key={title} className={`${cardOnBackground} ${hoverLift} h-full p-6`}>
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-heading">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
              </article>
            ))}
          </MobileSlider>
        </div>
      </div>
    </Section>

    {/* MEMBERSHIPS */}
    <Section
      id="memberships"
      tone="surface"
      title="MEMBERSHIPS & LICENCES"
      subtitle="Active members of associations in structural engineering, taking part in seminars and conferences."
    >
      <MobileSlider label="Memberships and licences" gridClassName="sm:grid-cols-2 lg:grid-cols-5">
        {memberships.map(({ icon: Icon, kind, name, tag }) => (
          <article key={`${name}-${tag}`} className={`${cardOnSurface} ${hoverLift} h-full p-6`}>
            <Icon className="size-6 text-primary" aria-hidden="true" />
            <p className="mt-4 text-xs font-semibold text-secondary">{kind}</p>
            <h3 className="mt-1 font-semibold leading-snug text-heading">{name}</h3>
            <p className="mt-3 inline-block bg-surface px-3 py-1 text-sm font-semibold text-primary">
              {tag}
            </p>
          </article>
        ))}
      </MobileSlider>
    </Section>

    {/* ORGANISATION STRUCTURE */}
    <Section
      id="structure"
      tone="background"
      title="ORGANISATION STRUCTURE"
      subtitle="When the structure is clear, the decisions are fast"
    >
      <OrgChart />
    </Section>

    {/* COMPANY PROFILE DOWNLOAD */}
    <Section
      id="company-profile"
      tone="surface"
      title="COMPANY PROFILE"
      subtitle="Everything about Tectonic Engineering in one document. Download it, or read it online."
    >
      <div className="grid items-start gap-12 lg:grid-cols-5">
        <Reveal from="left" className="lg:col-span-2">
          <BrochureCover />
        </Reveal>

        <Reveal from="right" delay={150} className="lg:col-span-3">
          <h3 className="text-xl font-semibold text-heading">What's inside</h3>

          <ol className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {profileContents.map(({ title, text }, index) => (
              <li key={title} className="flex gap-3">
                <span className="w-7 shrink-0 text-lg font-extrabold text-secondary" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium text-heading">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <dl className="mt-8 flex flex-wrap gap-3">
            {profileDetails.map(({ label, value }) => (
              <div key={label} className="flex gap-2 border border-border bg-background px-4 py-2 text-sm">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold text-heading">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={PROFILE_PDF}
              download={PROFILE_FILE_NAME}
              className="group inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3 font-semibold text-surface transition hover:bg-transparent hover:text-primary"
            >
              <FaDownload
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download PDF
            </a>
            <a
              href={PROFILE_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-border bg-background px-6 py-3 font-semibold text-heading transition hover:border-primary hover:text-primary"
            >
              <FaFilePdf className="size-4" aria-hidden="true" />
              View online
              <FaExternalLinkAlt className="size-3" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </Section>

    {/* CALL TO ACTION */}
    <section className="bg-primary py-14 text-surface sm:py-16">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Have a project in mind?</h2>
          <p className="mt-2 max-w-xl text-surface/80">
            Talk to us about structural design, peer review, audit or steel
            detailing.
          </p>
        </div>
        {/* Using react-router? Swap this <a> for <Link to="/contact">. */}
        <a
          href="/contact"
          className="group inline-flex shrink-0 items-center gap-2 border border-surface bg-surface px-6 py-3 font-semibold text-primary transition hover:bg-transparent hover:text-surface"
        >
          Contact us
          <FaArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </Reveal>
    </section>
  </main>
);

export default About;