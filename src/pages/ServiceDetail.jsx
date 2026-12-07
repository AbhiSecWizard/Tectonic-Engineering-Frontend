import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Title from "../components/Title";
import { getServiceBySlug, servicePath, services } from "../data/servicesData";

const Tick = () => (
  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-xs text-white">
    &#10003;
  </span>
);

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!service) return <Navigate to="/services" replace />;

  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <main className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <Link to="/services" className="hover:text-primary">
            Services
          </Link>
          <span className="mx-2">/</span>
          <span className="text-heading">{service.name}</span>
        </nav>

        <Title title={service.name} subtitle={service.group} />

        {/* Image + intro */}
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="relative">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="h-80 w-full rounded-2xl object-cover shadow-lg lg:h-[460px]"
            />
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-secondary" />
          </div>

          <div>
            {service.intro.map((paragraph) => (
              <p key={paragraph} className="mb-4 leading-8 text-body">
                {paragraph}
              </p>
            ))}

            {service.list && (
              <>
                <h3 className="mb-4 mt-8 text-lg font-bold text-heading">
                  {service.listTitle}
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.list.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-body">
                      <Tick />
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {service.tools && (
              <>
                <h3 className="mb-3 mt-8 text-lg font-bold text-heading">
                  Software We Use
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Offerings (numbered cards) */}
        {service.offerings && (
          <section className="mt-16">
            <h2 className="mb-6 text-xl font-bold text-heading">
              {service.offeringsTitle}
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {service.offerings.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-6 transition hover:shadow-md"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-base font-bold text-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-2 font-bold text-heading">{item.title}</h3>
                  <p className="text-sm leading-6 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Highlights */}
        {service.highlights && (
          <section className="mt-16">
            <h2 className="mb-6 text-xl font-bold text-heading">
              {service.highlightsTitle}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-6 transition hover:shadow-md"
                >
                  <h3 className="mb-2 flex items-start gap-2 font-bold text-heading">
                    <Tick />
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Work procedure */}
        {service.process && (
          <section className="mt-16 rounded-2xl bg-primary p-6 text-white md:p-10">
            <h2 className="mb-8 text-xl font-bold text-secondary">
              {service.processTitle}
            </h2>
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {service.process.map((step, index) => (
                <li key={step.title}>
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold">
                    {index + 1}
                  </span>
                  <h3 className="mb-1 font-semibold">{step.title}</h3>
                  <p className="text-sm leading-6 text-white/80">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Deliverables + benefits */}
        {(service.deliverables || service.benefits) && (
          <section className="mt-16 grid gap-6 lg:grid-cols-2">
            {service.deliverables && (
              <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
                <h2 className="mb-5 text-lg font-bold text-heading">
                  {service.deliverablesTitle || "What You Receive"}
                </h2>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-body">
                      <Tick />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.benefits && (
              <div className="rounded-2xl bg-primary p-6 text-white md:p-8">
                <h2 className="mb-5 text-lg font-bold text-secondary">Benefits</h2>
                <ul className="space-y-3">
                  {service.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Tick />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Projects */}
        {service.projects && (
          <section className="mt-16 rounded-2xl border border-border bg-surface p-6 shadow-sm md:p-8">
            <h2 className="text-lg font-bold text-heading">Projects</h2>
            {service.projectsNote && (
              <p className="mb-5 mt-1 text-sm text-muted">
                {service.projectsNote}
              </p>
            )}
            <div
              className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
                service.projectsNote ? "" : "mt-5"
              }`}
            >
              {service.projects.map((project) => (
                <div
                  key={project}
                  className="rounded-xl border-l-4 border-secondary bg-background p-4 text-sm font-medium text-body"
                >
                  {project}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {service.faqs && (
          <section className="mt-16">
            <h2 className="mb-5 text-xl font-bold text-heading">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {service.faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-border bg-surface p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-heading">
                    {item.q}
                    <span className="text-xl text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Other services */}
        <section className="mt-16">
          <h2 className="mb-5 text-lg font-bold text-heading">Other Services</h2>
          <div className="flex flex-wrap gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={servicePath(item)}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-body transition hover:border-primary hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-primary p-8 text-center text-white">
          <h2 className="mb-2 text-xl font-bold text-secondary">
            Need {service.name}?
          </h2>
          <p className="mb-6 text-sm text-white/80">
            Share your project details and our team will get in touch.
          </p>
          <Link
            to="/contact-us"
            className="inline-block rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ServiceDetail;