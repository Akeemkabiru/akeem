import { profile } from "@/content/profile";

/** Two backgrounds, solid because they exist, meeting in a direction that is still dashed. */
export function PathDiagram() {
  const { science, software, direction } = profile.path;

  return (
      <dl className="grid grid-cols-2 gap-x-6 sm:gap-x-8">
        <div data-voice="science" className="border-t-2 border-ink pt-4 pb-6">
          <dt className="term text-subtitle">{science.name}</dt>
          <dd className="mt-1 text-small text-muted">{science.detail}</dd>
        </div>
        <div className="border-t-2 border-ink pt-4 pb-6">
          <dt className="term text-subtitle">{software.name}</dt>
          <dd className="mt-1 text-small text-muted">{software.detail}</dd>
        </div>
        <div aria-hidden className="col-span-2 h-24 sm:h-32">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="size-full fill-none stroke-ink"
          >
            <path d="M25 0V35Q25 60 50 60" vectorEffect="non-scaling-stroke" strokeWidth={1.5} />
            <path d="M75 0V35Q75 60 50 60" vectorEffect="non-scaling-stroke" strokeWidth={1.5} />
            <path
              d="M50 60V100"
              vectorEffect="non-scaling-stroke"
              strokeWidth={2}
              strokeDasharray="5 5"
              className="stroke-accent"
            />
          </svg>
        </div>
        <div
          data-voice="science"
          className="col-span-2 mx-auto w-full max-w-narrow border border-dashed border-ink p-5 text-center"
        >
          <dt className="term text-title">{direction.name}</dt>
          <dd className="mt-1 text-small text-muted">{direction.detail}</dd>
        </div>
      </dl>
  );
}
