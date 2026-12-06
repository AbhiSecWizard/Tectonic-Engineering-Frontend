import { useEffect, useRef, useState } from "react";
import {
  FaClipboardCheck,
  FaEnvelope,
  FaHandshake,
  FaMapMarkerAlt,
  FaMonument,
  FaPhoneAlt,
  FaTools,
  FaUserGraduate,
  FaUsers,
} from "react-icons/fa";
import Title from "../components/Title";

const CONTACT = {
  email: "tectoniceng@outlook.com",
  phone: "+91 8800683542",
  phoneHref: "tel:+918800683542",
  address: "1006, Hemkunt Tower-6, Rajendra Place, New Delhi – 110008",
};

// Backend base URL. Set VITE_API_URL in your frontend .env to override.
const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://tectonic-engineering-backend-server.vercel.app"
).replace(/\/+$/, "");

// Same rules as the backend (applicationController / Application model)
const MAX_CV_SIZE_MB = 5; // keep this equal to the limit in your uploadCv middleware
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const PHONE_REGEX = /^[+]?[0-9\s-]{10,15}$/;
const NOTICE_PERIODS = [
  "Immediate",
  "15 days",
  "30 days",
  "45 days",
  "60 days",
  "90 days",
  "More than 90 days",
];

const stats = [
  { value: "2019", label: "Year we were founded" },
  { value: "3 → 8", label: "Team size, 2019 to 2025" },
  { value: "13", label: "Esteemed clients" },
  { value: "5", label: "Landmark statues" },
];

const reasons = [
  {
    icon: FaMonument,
    title: "Landmark projects",
    text: "Work on statues up to 351 ft tall and a technology park in Cape Verde, Africa.",
  },
  {
    icon: FaHandshake,
    title: "Leading clients",
    text: "Design and detailing for IOCL, BHEL, L&T, Power Grid, DMRC, Indian Railway and more.",
  },
  {
    icon: FaUsers,
    title: "A team that values people",
    text: "Our team members are our assets, and we work together in a well-defined hierarchy.",
  },
  {
    icon: FaTools,
    title: "The right tools",
    text: "STAAD Pro, ETABS, SAFE, Tekla Structures and IDEA StatiCa, plus our own library of national and international codes and books.",
  },
  {
    icon: FaClipboardCheck,
    title: "Documented, reviewed work",
    text: "We work to ISO 9001 guidelines, document every piece of information, and study analysis results against codal requirements.",
  },
  {
    icon: FaUserGraduate,
    title: "Part of the professional community",
    text: "We are active in The Institution of Engineers and IAStructE, and take part in seminars and conferences.",
  },
];

const divisions = [
  {
    id: "structure-design",
    name: "Structure Design",
    lead: "Led by Er. Subhankar Petal, Chartered Engineer (IEI) with an M.Tech in Structural Engineering",
    description:
      "Structural design and drafting, peer review, value engineering, structural audit, cost optimisation, and BOQ & bar bending schedules.",
    roles: [
      "Sr. Engineer (Team Leader)",
      "Engineer / Jr. Engineer",
      "Sr. Detailer",
      "Jr. Draftsman",
    ],
    tools: ["STAAD Pro", "ETABS", "SAFE", "AutoCAD"],
  },
  {
    id: "steel-detailing",
    name: "Steel Detailing",
    lead: "Led by Chinmoy Mondal, B.Tech (Civil) with 10+ years in structural steel detailing",
    description:
      "Detail fabrication drawings with CAM data, general arrangement drawings and connection design.",
    roles: [
      "Manager / Team Leader",
      "Modeler",
      "Editor (Detailer)",
      "Checker",
      "QA / QC",
    ],
    tools: ["Tekla Structures", "AutoCAD", "IDEA StatiCa"],
  },
];

const applyHref = (subject) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

const inputClass = `w-full border border-border bg-background px-3 py-2 text-sm text-body placeholder:text-muted ${focusRing}`;

// ------------------------------------------------------------------
// Helpers for opening data coming from the backend
// ------------------------------------------------------------------

// Turns an array or a multi-line / comma separated string into a clean array.
const toList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value || "")
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
};

// Responsibilities / requirements are "one per line", so never split on commas.
const toLines = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value || "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
};

const parseDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (date) => (date ? date.toLocaleDateString("en-IN") : "");

// Backend field names can differ, so we normalise them in one place.
// `id` is the real database id (sent with the application), or "" if missing.
const normalizeOpening = (o) => ({
  id: String(o._id || o.id || ""),
  title: o.title || o.jobTitle || "Untitled position",
  division: o.department || o.division || "",
  type: o.employmentType || o.type || "",
  location: o.location || "",
  experience: o.experience || "",
  vacancies: o.vacancies || o.openings || "",
  lastDate: parseDate(o.lastDate || o.lastDateToApply),
  urgent: Boolean(o.urgent ?? o.isUrgent ?? o.urgentHiring),
  status: String(o.status || "open").toLowerCase(),
  summary: o.description || "",
  responsibilities: toLines(o.responsibilities),
  requirements: toLines(o.requirements),
  skills: toList(o.skills),
});

// An opening hides itself after its last date (the whole last day counts).
const isStillOpen = (opening) => {
  if (opening.status !== "open") return false;
  if (!opening.lastDate) return true;
  const endOfLastDay = new Date(opening.lastDate);
  endOfLastDay.setHours(23, 59, 59, 999);
  return endOfLastDay >= new Date();
};

// ------------------------------------------------------------------
// Application form helpers
// ------------------------------------------------------------------

const initialForm = {
  opening: "",
  name: "",
  email: "",
  phone: "",
  city: "",
  experienceYears: "",
  noticePeriod: "",
  linkedin: "",
  message: "",
  consent: false,
  website: "", // honeypot: real people never see or fill this
};

const isHttpUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const validateApplication = (form, file) => {
  const errors = [];
  const name = form.name.trim();
  const email = form.email.trim();
  const phone = form.phone.trim();
  const linkedin = form.linkedin.trim();
  const years = Number(form.experienceYears);

  if (name.length < 2 || name.length > 100) {
    errors.push("Please enter your full name");
  }
  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    errors.push("Please enter a valid email address");
  }
  if (!PHONE_REGEX.test(phone)) {
    errors.push("Please enter a valid phone number");
  }
  if (
    form.experienceYears === "" ||
    !Number.isFinite(years) ||
    years < 0 ||
    years > 60
  ) {
    errors.push("Please enter your years of experience (0 to 60)");
  }
  if (linkedin && (!isHttpUrl(linkedin) || linkedin.length > 200)) {
    errors.push("LinkedIn link must start with http:// or https://");
  }
  if (!file) {
    errors.push("Please attach your CV as a PDF");
  } else {
    const isPdf =
      file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (!isPdf) errors.push("The CV must be a PDF file");
    if (file.size > MAX_CV_SIZE_MB * 1024 * 1024) {
      errors.push(`The CV must be smaller than ${MAX_CV_SIZE_MB} MB`);
    }
  }
  if (!form.consent) {
    errors.push("Please agree to the data consent to apply");
  }

  return errors;
};

// ------------------------------------------------------------------
// Small components
// ------------------------------------------------------------------

const SectionHeading = ({ children }) => (
  <div>
    <h2 className="text-2xl font-bold text-heading">{children}</h2>
    <span className="mt-2 block h-0.5 w-16 bg-primary" aria-hidden="true" />
  </div>
);

const Field = ({ label, htmlFor, required, children, className = "" }) => (
  <div className={className}>
    <label
      htmlFor={htmlFor}
      className="mb-1 block text-sm font-medium text-heading"
    >
      {label}
      {required && (
        <span className="text-red-600" aria-hidden="true">
          {" "}
          *
        </span>
      )}
    </label>
    {children}
  </div>
);

const OpeningCard = ({ opening, onApply }) => {
  const {
    title,
    division,
    location,
    type,
    experience,
    vacancies,
    lastDate,
    urgent,
    summary,
    responsibilities,
    requirements,
    skills,
  } = opening;

  const meta = [division, location, type, experience]
    .filter(Boolean)
    .join(" · ");
  const extra = [
    vacancies
      ? `${vacancies} ${Number(vacancies) === 1 ? "vacancy" : "vacancies"}`
      : "",
    lastDate ? `Apply by ${formatDate(lastDate)}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-heading">{title}</h3>
        {urgent && (
          <span className="bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
            Urgent hiring
          </span>
        )}
      </div>

      {meta && <p className="mt-1 text-sm text-muted">{meta}</p>}
      {extra && <p className="mt-1 text-xs text-muted">{extra}</p>}

      {summary && (
        <p className="mt-3 text-sm leading-relaxed text-body">{summary}</p>
      )}

      {responsibilities.length > 0 && (
        <>
          <p className="mt-4 text-sm font-semibold text-heading">
            Responsibilities
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-body">
            {responsibilities.map((item, i) => (
              <li key={`${i}-${item}`}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {requirements.length > 0 && (
        <>
          <p className="mt-4 text-sm font-semibold text-heading">
            Requirements
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-body">
            {requirements.map((item, i) => (
              <li key={`${i}-${item}`}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill, i) => (
            <li
              key={`${i}-${skill}`}
              className="bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}

      {opening.id ? (
        <button
          type="button"
          onClick={() => onApply(opening.id)}
          className={`mt-5 bg-primary px-5 py-2.5 text-sm font-semibold text-surface hover:bg-footer ${focusRing}`}
        >
          Apply now
        </button>
      ) : (
        <a
          href={applyHref(`Application: ${title}`)}
          className={`mt-5 inline-block text-sm font-semibold text-primary hover:text-secondary ${focusRing}`}
        >
          Apply by email
        </a>
      )}
    </li>
  );
};

// ------------------------------------------------------------------
// Page
// ------------------------------------------------------------------

const Career = () => {
  const [openings, setOpenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState(initialForm);
  const [cvFile, setCvFile] = useState(null);
  const [fileKey, setFileKey] = useState(0); // changing it clears the file input
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { type: "success" | "error", message, errors }
  const formRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadOpenings = async () => {
      try {
        const res = await fetch(`${API_URL}/api/openings`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);

        const json = await res.json();
        const raw = Array.isArray(json)
          ? json
          : json?.data || json?.openings || [];

        const list = (Array.isArray(raw) ? raw : [])
          .map(normalizeOpening)
          .filter(isStillOpen)
          // urgent openings first; Array.sort is stable so the rest keep order
          .sort((a, b) => Number(b.urgent) - Number(a.urgent));

        setOpenings(list);
        setError("");
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Failed to load openings:", err);
        setError("Could not load openings right now. Please try again later.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadOpenings();
    return () => controller.abort();
  }, []);

  const setField = (name) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // "Apply now" on an opening card: pick that job and jump to the form
  const handleApplyClick = (openingId) => {
    setForm((prev) => ({ ...prev, opening: openingId }));
    setResult(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const errors = validateApplication(form, cvFile);
    if (errors.length > 0) {
      setResult({ type: "error", message: "Please correct the form", errors });
      return;
    }

    const data = new FormData();
    data.append("opening", form.opening);
    data.append("name", form.name.trim());
    data.append("email", form.email.trim());
    data.append("phone", form.phone.trim());
    data.append("city", form.city.trim());
    data.append("experienceYears", form.experienceYears);
    data.append("noticePeriod", form.noticePeriod);
    data.append("linkedin", form.linkedin.trim());
    data.append("message", form.message.trim());
    data.append("consent", "true");
    data.append("website", form.website);
    data.append("cv", cvFile);

    setSubmitting(true);
    setResult(null);

    try {
      // No Content-Type header: the browser sets the multipart boundary itself
      const res = await fetch(`${API_URL}/api/applications`, {
        method: "POST",
        body: data,
      });

      let json = {};
      try {
        json = await res.json();
      } catch {
        // response was not JSON
      }

      if (!res.ok) {
        setResult({
          type: "error",
          message: json.message || "Could not submit your application.",
          errors: Array.isArray(json.errors) ? json.errors : [],
        });
        return;
      }

      setResult({
        type: "success",
        message:
          json.message || "Thank you! Your application has been received.",
        errors: [],
      });
      setForm(initialForm);
      setCvFile(null);
      setFileKey((key) => key + 1);
    } catch (err) {
      console.error("Application submit failed:", err);
      setResult({
        type: "error",
        message:
          "Could not reach the server. Please check your connection and try again.",
        errors: [],
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <header className="bg-primary py-16 text-surface sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl">CAREERS</h1>
          <p className="mt-4 max-w-2xl text-xl text-surface/90">
            Join a team that designs and details complex structures across India
            and Africa.
          </p>
          <p className="mt-2 text-surface/80">
            We work because we love to work.
          </p>
        </div>
      </header>

      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-3">
            <SectionHeading>WORK WITH US</SectionHeading>
            <div className="mt-8 space-y-5 leading-relaxed text-body">
              <p>
                Tectonic Engineering Solution LLP began in 2019 as a team of 3
                and now has a technical team of 8. We believe in working for the
                love of the work, not only for money.
              </p>
              <p>
                Every project starts with a structural scheme that we discuss
                in-house. We then build a 3D model in design software and study
                the analysis results against codal requirements. Working here
                means seeing how a design goes from the first idea to the issued
                drawings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {stats.map(({ value, label }) => (
              <div key={label} className="border border-border bg-background p-5">
                <p className="text-3xl font-bold text-primary">{value}</p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Title
            title="WHY WORK WITH US"
            subtitle="What you get to be part of at Tectonic Engineering"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <article key={title} className="border border-border bg-surface p-6">
                <span className="flex size-14 items-center justify-center rounded-full border border-primary text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-heading">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Title
            title="OUR TEAMS"
            subtitle="Two divisions, each with its own roles and tools"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {divisions.map(({ id, name, lead, description, roles, tools }) => (
              <article
                key={id}
                className="border border-border bg-background p-8"
              >
                <h3 className="text-xl font-semibold text-heading">{name}</h3>
                <p className="mt-1 text-sm text-muted">{lead}</p>
                <p className="mt-4 leading-relaxed text-body">{description}</p>

                <p className="mt-6 text-sm font-semibold text-heading">
                  Roles in this team
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {roles.map((role) => (
                    <li
                      key={role}
                      className="border border-border bg-surface px-3 py-1.5 text-sm text-body"
                    >
                      {role}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm font-semibold text-heading">
                  Tools you will use
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-muted">
            Administrative staff support both divisions.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading>OPEN POSITIONS</SectionHeading>

            {loading ? (
              <p className="mt-8 text-body" role="status">
                Loading openings...
              </p>
            ) : error ? (
              <div
                className="mt-8 border border-border bg-surface p-6 text-body"
                role="alert"
              >
                {error}
              </div>
            ) : openings.length > 0 ? (
              <ul className="mt-8 space-y-4">
                {openings.map((opening, index) => (
                  <OpeningCard
                    key={opening.id || `opening-${index}`}
                    opening={opening}
                    onApply={handleApplyClick}
                  />
                ))}
              </ul>
            ) : (
              <div className="mt-8 border border-border bg-surface p-6">
                <p className="font-semibold text-heading">
                  No specific openings are listed on this page.
                </p>
                <p className="mt-2 leading-relaxed text-body">
                  Interested in working with us? Send us your application with
                  your CV and tell us which team and role you have in mind.
                </p>
              </div>
            )}
          </div>

          <div ref={formRef} id="apply-form" className="scroll-mt-24">
            <SectionHeading>HOW TO APPLY</SectionHeading>

            <div className="mt-8 border border-border bg-surface p-6">
              <p className="leading-relaxed text-body">
                Fill in the form and attach your CV as a PDF. Fields marked{" "}
                <span className="text-red-600">*</span> are required.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 grid gap-4 sm:grid-cols-2"
              >
                <Field
                  label="Position"
                  htmlFor="app-opening"
                  className="sm:col-span-2"
                >
                  <select
                    id="app-opening"
                    value={form.opening}
                    onChange={setField("opening")}
                    className={inputClass}
                  >
                    <option value="">General application (no specific position)</option>
                    {openings
                      .filter((o) => o.id)
                      .map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.title}
                          {o.location ? ` — ${o.location}` : ""}
                        </option>
                      ))}
                  </select>
                </Field>

                <Field label="Full name" htmlFor="app-name" required>
                  <input
                    id="app-name"
                    type="text"
                    value={form.name}
                    onChange={setField("name")}
                    maxLength={100}
                    autoComplete="name"
                    className={inputClass}
                  />
                </Field>

                <Field label="Email" htmlFor="app-email" required>
                  <input
                    id="app-email"
                    type="email"
                    value={form.email}
                    onChange={setField("email")}
                    maxLength={150}
                    autoComplete="email"
                    className={inputClass}
                  />
                </Field>

                <Field label="Phone" htmlFor="app-phone" required>
                  <input
                    id="app-phone"
                    type="tel"
                    value={form.phone}
                    onChange={setField("phone")}
                    maxLength={15}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </Field>

                <Field label="City" htmlFor="app-city">
                  <input
                    id="app-city"
                    type="text"
                    value={form.city}
                    onChange={setField("city")}
                    maxLength={80}
                    autoComplete="address-level2"
                    className={inputClass}
                  />
                </Field>

                <Field
                  label="Years of experience"
                  htmlFor="app-experience"
                  required
                >
                  <input
                    id="app-experience"
                    type="number"
                    min="0"
                    max="60"
                    step="0.5"
                    inputMode="decimal"
                    value={form.experienceYears}
                    onChange={setField("experienceYears")}
                    className={inputClass}
                  />
                </Field>

                <Field label="Notice period" htmlFor="app-notice">
                  <select
                    id="app-notice"
                    value={form.noticePeriod}
                    onChange={setField("noticePeriod")}
                    className={inputClass}
                  >
                    <option value="">Select</option>
                    {NOTICE_PERIODS.map((period) => (
                      <option key={period} value={period}>
                        {period}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="LinkedIn profile"
                  htmlFor="app-linkedin"
                  className="sm:col-span-2"
                >
                  <input
                    id="app-linkedin"
                    type="url"
                    value={form.linkedin}
                    onChange={setField("linkedin")}
                    maxLength={200}
                    placeholder="https://www.linkedin.com/in/your-name"
                    className={inputClass}
                  />
                </Field>

                <Field
                  label="Message"
                  htmlFor="app-message"
                  className="sm:col-span-2"
                >
                  <textarea
                    id="app-message"
                    rows={4}
                    value={form.message}
                    onChange={setField("message")}
                    maxLength={1000}
                    placeholder="Anything you would like us to know (optional)"
                    className={inputClass}
                  />
                </Field>

                <Field
                  label={`CV (PDF, up to ${MAX_CV_SIZE_MB} MB)`}
                  htmlFor="app-cv"
                  required
                  className="sm:col-span-2"
                >
                  <input
                    key={fileKey}
                    id="app-cv"
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(event) =>
                      setCvFile(event.target.files?.[0] || null)
                    }
                    className={`${inputClass} file:mr-3 file:border-0 file:bg-primary file:px-3 file:py-1 file:text-sm file:font-semibold file:text-surface`}
                  />
                </Field>

                {/* Honeypot: hidden from people, bots tend to fill it in */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="app-website">Website</label>
                  <input
                    id="app-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={setField("website")}
                  />
                </div>

                <label
                  htmlFor="app-consent"
                  className="flex items-start gap-3 text-sm text-body sm:col-span-2"
                >
                  <input
                    id="app-consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={setField("consent")}
                    className={`mt-0.5 size-4 shrink-0 ${focusRing}`}
                  />
                  <span>
                    I agree that Tectonic Engineering may store and use my
                    details and CV to process this application.{" "}
                    <span className="text-red-600" aria-hidden="true">
                      *
                    </span>
                  </span>
                </label>

                {result && (
                  <div
                    role={result.type === "error" ? "alert" : "status"}
                    className={`border p-4 text-sm sm:col-span-2 ${
                      result.type === "success"
                        ? "border-green-300 bg-green-50 text-green-800"
                        : "border-red-300 bg-red-50 text-red-800"
                    }`}
                  >
                    <p className="font-semibold">{result.message}</p>
                    {result.errors?.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {result.errors.map((message, i) => (
                          <li key={`${i}-${message}`}>{message}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`bg-primary px-6 py-3 text-sm font-semibold text-surface hover:bg-footer disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                  >
                    {submitting ? "Submitting..." : "Submit application"}
                  </button>
                </div>
              </form>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm font-semibold text-heading">
                  Prefer email or a call?
                </p>
                <p className="mt-1 text-sm text-body">
                  Send your CV to{" "}
                  <span className="font-medium text-heading">
                    {CONTACT.email}
                  </span>{" "}
                  and mention the team (Structure Design or Steel Detailing) and
                  the role you are interested in.
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={applyHref("Job application")}
                    className={`flex items-center gap-2 border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-surface ${focusRing}`}
                  >
                    <FaEnvelope className="size-4" aria-hidden="true" />
                    Email your CV
                  </a>
                  <a
                    href={CONTACT.phoneHref}
                    className={`flex items-center gap-2 border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-surface ${focusRing}`}
                  >
                    <FaPhoneAlt className="size-4" aria-hidden="true" />
                    {CONTACT.phone}
                  </a>
                </div>

                <p className="mt-6 flex gap-3 border-t border-border pt-5 text-sm text-body">
                  <FaMapMarkerAlt
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    {CONTACT.address}. Our office is equipped with modern
                    facilities.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Career;