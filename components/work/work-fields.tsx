import { profile } from "@/content/profile";

/** The fields behind the work, for when no case study can be shown. */
export function WorkFields({ headingLevel: Heading }: { headingLevel: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-8 gap-y-10 md:grid-cols-3">
      {profile.fields.map(({ term, detail }) => (
        <li key={term} className="border-t-2 border-ink pt-5">
          <Heading className="text-title">{term}</Heading>
          <p className="mt-3 max-w-narrow text-muted">{detail}</p>
        </li>
      ))}
    </ul>
  );
}
