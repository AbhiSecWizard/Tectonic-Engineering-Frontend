import MobileSlider from "./MobileSlider";

// The steps are a real sequence, so they render as a numbered list (<ol>).
const HowWeWorkSteps = ({ steps }) => (
  <MobileSlider as="ol" label="How we work" gridClassName="sm:grid-cols-2 lg:grid-cols-3">
    {steps.map(({ title, text }, index) => (
      <article
        key={title}
        className="group h-full border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-lg"
      >
        <span
          className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-surface transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        >
          {index + 1}
        </span>
        <h3 className="mt-4 text-lg font-semibold text-heading">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
      </article>
    ))}
  </MobileSlider>
);

export default HowWeWorkSteps;