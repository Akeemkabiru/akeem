interface Term {
  term: string;
  detail: string;
}

/** Terms beside their explanations, one ruled row each. Terms take the section's voice. */
export function TermList({ items }: { items: readonly Term[] }) {
  return (
    <dl className="border-t border-ink">
      {items.map(({ term, detail }) => (
        <div
          key={term}
          className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[2fr_3fr]"
        >
          <dt className="term text-subtitle">{term}</dt>
          <dd className="text-muted">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
