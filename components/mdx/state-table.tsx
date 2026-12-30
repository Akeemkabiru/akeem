import { Figure } from "./figure";

interface State {
  name: string;
  meaning: string;
  next: string;
  /** Marks a state that needs attention before it can finish. */
  unresolved?: boolean;
}

interface StateTableProps {
  states: State[];
  caption: string;
}

/** What each state means to the person waiting on it, and what moves it on. */
export function StateTable({ states, caption }: StateTableProps) {
  return (
    <Figure caption={caption}>
      <div role="table" aria-label={caption} className="border-t border-ink">
        <div role="rowgroup" className="sr-only">
          <div role="row">
            <span role="columnheader">State</span>
            <span role="columnheader">What it means</span>
            <span role="columnheader">What happens next</span>
          </div>
        </div>
        <div role="rowgroup">
          {states.map((state) => (
            <div
              key={state.name}
              role="row"
              className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[10rem_1fr_1fr]"
            >
              <span role="cell" className="flex items-center gap-2.5 self-start font-semibold">
                <span
                  aria-hidden
                  className={`size-2.5 shrink-0 rounded-full border border-ink ${state.unresolved ? "bg-accent" : "bg-paper"}`}
                />
                {state.name}
              </span>
              <span role="cell" className="text-small">
                {state.meaning}
              </span>
              <span role="cell" className="text-small text-muted">
                {state.next}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Figure>
  );
}
