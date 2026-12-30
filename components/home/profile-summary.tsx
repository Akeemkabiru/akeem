import { ArrowLink } from "@/components/ui/arrow-link";
import { profile } from "@/content/profile";

export function ProfileSummary() {
  return (
    <section aria-labelledby="profile" className="wrap grid gap-x-8 gap-y-6 pt-section md:grid-cols-12">
      <h2 id="profile" className="text-small font-semibold md:col-span-3 md:pt-2">
        About me
      </h2>
      <div className="md:col-span-8">
        <p className="text-title font-medium text-pretty">{profile.short}</p>
        <div className="mt-8">
          <ArrowLink href="/about">Background and experience</ArrowLink>
        </div>
      </div>
    </section>
  );
}
