import { formatDate } from "@/lib/format-date";

/** Only drafts have no date, and drafts only appear in development. */
export function PublishedDate({ date }: { date?: string }) {
  if (!date) return <span>Draft, not published</span>;
  return <time dateTime={date}>{formatDate(date)}</time>;
}
