import { Link } from "react-router-dom";
import Title from "../components/Title";
import { SERVICE_GROUPS, services, servicePath } from "../data/servicesData";

const Services = () => {
  return (
    <main className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Title
          title="Our Services"
          subtitle="We don't just sell services, we deliver solutions."
        />

        <p className="mx-auto mb-14 max-w-3xl text-center leading-8 text-body">
          Tectonic Engineering approaches every project being highly responsive
          to client needs, extremely flexible in our outlook and by unleashing
          the full force of our creativity, all while staying within the
          practical bounds of the project. Clients can rely on us to provide
          brilliant but functional outcomes to make the project a success.
        </p>

        {SERVICE_GROUPS.map((group) => {
          const items = services.filter((service) => service.group === group);

          return (
            <section key={group} className="mb-14 last:mb-0">
              <h2 className="mb-6 border-l-4 border-secondary pl-4 text-xl font-bold uppercase tracking-wide text-heading">
                {group}
              </h2>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service, index) => (
                  <Link
                    key={service.slug}
                    to={servicePath(service)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-sm font-bold text-secondary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="mb-2 text-lg font-bold text-heading">
                        {service.name}
                      </h3>
                      <p className="mb-5 flex-1 text-sm leading-6 text-muted">
                        {service.summary}
                      </p>
                      <span className="text-sm font-semibold text-primary transition-transform group-hover:translate-x-1">
                        Learn more &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <div className="mt-16 rounded-2xl bg-primary p-8 text-center text-white">
          <h2 className="mb-2 text-xl font-bold text-secondary">
            Have a project in mind?
          </h2>
          <p className="mb-6 text-sm text-white/80">
            Tell us about your structure and we will get back to you.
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

export default Services;