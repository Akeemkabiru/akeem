import type { Heading } from "@/lib/content/collection";

/** In-page contents. */
export function ContentsNav({ headings }: { headings: Heading[] }) {
  if (headings.length < 2) return null;

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <ul className="border-l border-rule text-small">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className="-ml-px block border-l border-transparent py-1 pl-4 text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
