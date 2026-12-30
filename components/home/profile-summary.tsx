import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/profile";

export function ProfileSummary() {
  return (
    <Section id="profile" title="About me">
      <p className="text-title font-medium text-pretty">{profile.opening}</p>
      <div className="mt-6">
        <ArrowLink href="/about">Background and experience</ArrowLink>
      </div>
    </Section>
  );
}
