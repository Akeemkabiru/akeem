import { Figure } from "./figure";

interface Step {
  title: string;
  detail: string;
  /** The step the figure is about; drawn in the accent colour. */
  highlight?: boolean;
}

interface StepFlowProps {
  steps: Step[];
  caption: string;
}

/** An ordered sequence: a row on wide screens, a vertical line on small ones. */
export function StepFlow({ steps, caption }: StepFlowProps) {
  return (
    <Figure caption={caption}>
      <ol className="flex flex-col lg:flex-row">
        {steps.map((step) => (
          <li
            key={step.title}
            className="relative flex-1 border-l border-ink pb-8 pl-6 last:pb-0 lg:border-t lg:border-l-0 lg:pt-6 lg:pr-6 lg:pb-0 lg:pl-0"
          >
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[0.34375rem] size-2.5 rounded-full border border-ink lg:-top-[0.34375rem] lg:left-0 ${step.highlight ? "bg-accent" : "bg-paper"}`}
            />
            <span className="block leading-snug font-semibold">{step.title}</span>
            <span className="mt-1 block text-small text-muted">{step.detail}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}
