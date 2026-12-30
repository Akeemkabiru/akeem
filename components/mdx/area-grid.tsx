interface Area {
  name: string;
  detail: string;
}

/** The areas of work in a project, set out as a ruled two-column index. */
export function AreaGrid({ areas }: { areas: Area[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {areas.map(({ name, detail }) => (
        <li key={name} className="border-t border-rule pt-4 pb-7">
          <h3 className="leading-snug">{name}</h3>
          <p className="mt-1 max-w-[26rem] text-small text-muted">{detail}</p>
        </li>
      ))}
    </ul>
  );
}
