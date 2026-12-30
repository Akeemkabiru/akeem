import type { Entry } from "@/lib/content/collection";
import { ContentsNav } from "./contents-nav";

/** Long-form MDX beside its contents list. */
export function ArticleBody({ entry }: { entry: Entry<unknown> }) {
  const { headings, Content } = entry;

  return (
    <div className="wrap grid gap-x-8 lg:grid-cols-12">
      <div className="hidden lg:col-span-3 lg:block">
        <ContentsNav headings={headings} />
      </div>
      <div className="prose min-w-0 lg:col-span-9">
        <Content />
      </div>
    </div>
  );
}
