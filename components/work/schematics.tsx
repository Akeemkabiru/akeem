import type { ReactNode } from "react";

interface SchematicProps {
  title: string;
  children: ReactNode;
}

/** Shared canvas for covers drawn from an idea in the project, not from its interface. */
function Schematic({ title, children }: SchematicProps) {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={title}
      className="size-full fill-none stroke-ink font-sans text-[30px] @min-[34rem]:text-[21px] [&_text]:fill-ink [&_text]:stroke-none"
    >
      {children}
    </svg>
  );
}

const modules = [
  "Patient management",
  "Outpatient",
  "Dental",
  "Laboratory",
  "Pharmacy",
  "Billing",
];

export function PlatformModulesSchematic() {
  return (
    <Schematic title="Diagram: six modules that belong to one platform: patient management, outpatient, dental, laboratory, pharmacy and billing.">
      {modules.map((module, index) => {
        const y = 75 + index * 70;
        return (
          <g key={module}>
            <text x={48} y={y + 7}>
              {module}
            </text>
            <path d={`M370 ${y}H752`} strokeOpacity={0.3} />
          </g>
        );
      })}
      <path
        d="M752 75V425"
        pathLength={1}
        strokeDasharray={1}
        className="trace stroke-accent"
        strokeWidth={3}
      />
      {modules.map((module, index) => (
        <circle
          key={module}
          cx={370}
          cy={75 + index * 70}
          r={8}
          className="fill-sunk"
          strokeWidth={2}
        />
      ))}
    </Schematic>
  );
}

const draftLines = [
  { y: 125, width: 420 },
  { y: 165, width: 385 },
  { y: 205, width: 440 },
  { y: 245, width: 300 },
  { y: 325, width: 410 },
  { y: 365, width: 365 },
];

export function WritingFeedbackSchematic() {
  return (
    <Schematic title="Diagram: a student's draft and feedback on it, side by side.">
      <text x={48} y={78}>
        Draft
      </text>
      <text x={560} y={78}>
        Feedback
      </text>
      {draftLines.map((line) => (
        <path key={line.y} d={`M48 ${line.y}h${line.width}`} strokeWidth={9} strokeOpacity={0.24} />
      ))}
      <path
        d="M508 125V365M508 245H560"
        pathLength={1}
        strokeDasharray={1}
        className="trace stroke-accent"
        strokeWidth={3}
      />
      <path d="M560 125V285" strokeWidth={2} />
      {[140, 175, 210, 245].map((y, index) => (
        <path
          key={y}
          d={`M582 ${y}h${[160, 140, 165, 90][index]}`}
          strokeWidth={5}
          strokeOpacity={0.7}
        />
      ))}
    </Schematic>
  );
}

const paymentStates = [
  { x: 120, y: 170, label: "Started", labelY: 130 },
  { x: 400, y: 170, label: "Pending", labelY: 130 },
  { x: 680, y: 170, label: "Confirmed", labelY: 130 },
  { x: 260, y: 370, label: "Failed", labelY: 422 },
  { x: 540, y: 370, label: "Stuck", labelY: 422 },
];

export function PaymentStatesSchematic() {
  return (
    <Schematic title="Illustration: states a payment can be in. It may be started, pending or confirmed, and it can also fail or get stuck.">
      <path d="M260 370L400 170L540 370" strokeOpacity={0.3} />
      <path
        d="M120 170H680"
        pathLength={1}
        strokeDasharray={1}
        className="trace stroke-accent"
        strokeWidth={3}
      />
      {paymentStates.map((state) => (
        <g key={state.label}>
          <circle cx={state.x} cy={state.y} r={13} className="fill-sunk" strokeWidth={2} />
          <text x={state.x} y={state.labelY} textAnchor="middle">
            {state.label}
          </text>
        </g>
      ))}
    </Schematic>
  );
}
