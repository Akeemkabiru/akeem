import type { ReactNode } from "react";

export interface Fact {
  label: string;
  value: ReactNode;
}

/** Labelled facts in a ruled row. Facts without a value are left out. */
export function FactList({ facts }: { facts: Fact[] }) {
  const known = facts.filter((fact) => fact.value);

  return (
    <dl className="grid gap-x-8 text-small sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
      {known.map((fact) => (
        <div key={fact.label} className="border-t border-rule py-4">
          <dt className="text-muted">{fact.label}</dt>
          <dd className="mt-1">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
