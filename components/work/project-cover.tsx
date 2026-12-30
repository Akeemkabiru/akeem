import Image from "next/image";
import { type ComponentType, ViewTransition } from "react";
import type { WorkCover, WorkEntry } from "@/lib/content/work";
import {
  ExamContinuitySchematic,
  PaymentConnectionsSchematic,
  PlatformModulesSchematic,
} from "./schematics";

type SchematicName = Extract<WorkCover, { kind: "schematic" }>["name"];

const schematics: Record<SchematicName, ComponentType> = {
  "platform-modules": PlatformModulesSchematic,
  "exam-continuity": ExamContinuitySchematic,
  "payment-connections": PaymentConnectionsSchematic,
};

function CoverArt({ cover, sizes }: { cover: WorkCover; sizes: string }) {
  if (cover.kind === "image") {
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        sizes={sizes}
        className="size-full object-cover"
      />
    );
  }
  const Drawing = schematics[cover.name];
  return <Drawing />;
}

interface ProjectCoverProps {
  project: WorkEntry;
  sizes: string;
  /** `banner` is shallower, for the full width of a case study. */
  shape?: "standard" | "banner";
}

const shapes = {
  standard: "aspect-[8/5]",
  banner: "aspect-[8/5] md:aspect-[5/2]",
} as const;

/** The same named element on lists and case studies, so it moves between them. */
export function ProjectCover({ project, sizes, shape = "standard" }: ProjectCoverProps) {
  return (
    <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
      <div className={`@container overflow-hidden rounded-small bg-sunk ${shapes[shape]}`}>
        <CoverArt cover={project.metadata.cover} sizes={sizes} />
      </div>
    </ViewTransition>
  );
}
