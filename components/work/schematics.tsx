import type { ReactNode } from "react";

interface SchematicProps {
  title: string;
  children: ReactNode;
}

/** Shared canvas for project diagrams. They show confirmed facts, never an interface. */
function Schematic({ title, children }: SchematicProps) {
  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label={title}
      className="size-full fill-none stroke-ink font-sans text-[29px] @min-[34rem]:text-[21px] [&_text]:fill-ink [&_text]:stroke-none"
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
const capabilities = [
  { label: "AI documentation", y: 110 },
  { label: "Voice notes", y: 203 },
  { label: "Offline registration", y: 297 },
  { label: "Access by role", y: 390 },
];
const PLATFORM_X = 400;

/** Modules on one side, engineering work on the other, one platform between them. */
export function PlatformModulesSchematic() {
  return (
    <Schematic title="Diagram of RivHeal. On one side, its modules: patient management, outpatient, dental, laboratory, pharmacy and billing. On the other, engineering work: AI documentation, voice notes, offline-first registration and role-based access. One platform joins them.">
      {modules.map((module, index) => {
        const y = 75 + index * 70;
        return (
          <g key={module}>
            <text x={290} y={y + 7} textAnchor="end">
              {module}
            </text>
            <path d={`M318 ${y}H${PLATFORM_X}`} strokeOpacity={0.35} />
            <circle cx={318} cy={y} r={7} className="fill-sunk" strokeWidth={2} />
          </g>
        );
      })}
      {capabilities.map(({ label, y }) => (
        <g key={label}>
          <path d={`M${PLATFORM_X} ${y}H500`} strokeOpacity={0.35} />
          <rect x={493} y={y - 7} width={14} height={14} className="fill-ink" stroke="none" />
          <text x={528} y={y + 7}>
            {label}
          </text>
        </g>
      ))}
      <path
        d={`M${PLATFORM_X} 55V445`}
        pathLength={1}
        strokeDasharray={1}
        className="trace stroke-accent"
        strokeWidth={4}
      />
    </Schematic>
  );
}

/** The aim of the exam work: the connection stops and the answer doesn't. */
export function ExamContinuitySchematic() {
  return (
    <Schematic title="Diagram of the aim of Scoolj's exam work. A connection line breaks in the middle and returns. The line for the student's answer runs beneath it without a break.">
      <rect x={330} y={95} width={170} height={310} className="fill-paper" stroke="none" />
      <text x={48} y={128}>
        Connection
      </text>
      <path d="M48 165H330M500 165H752" strokeWidth={3} />
      <path d="M330 165H500" strokeWidth={2} strokeDasharray="4 10" strokeOpacity={0.5} />
      <circle cx={330} cy={165} r={7} className="fill-sunk" strokeWidth={2} />
      <circle cx={500} cy={165} r={7} className="fill-sunk" strokeWidth={2} />
      <text x={415} y={225} textAnchor="middle">
        Dropped
      </text>
      <text x={48} y={308}>
        Exam answer
      </text>
      <path
        d="M48 345H752"
        pathLength={1}
        strokeDasharray={1}
        className="trace stroke-accent"
        strokeWidth={4}
      />
      <circle cx={752} cy={345} r={8} className="fill-accent stroke-accent" />
    </Schematic>
  );
}

const connections = [
  { label: "Paystack", y: 110 },
  { label: "Wallet APIs", y: 250 },
  { label: "WebSockets", y: 390 },
];

/** What the app is confirmed to connect to and hold. It shows no order of events. */
export function PaymentConnectionsSchematic() {
  return (
    <Schematic title="Diagram of Monietab. The app, with state held in Zustand, connects to Paystack, to third-party wallet APIs, and to WebSockets for real-time updates.">
      {connections.map(({ label, y }) => (
        <g key={label}>
          <path
            d={`M270 250H400V${y}H545`}
            pathLength={1}
            strokeDasharray={1}
            strokeWidth={label === "WebSockets" ? 4 : 1.5}
            className={label === "WebSockets" ? "trace stroke-accent" : undefined}
          />
          <circle cx={545} cy={y} r={8} className="fill-sunk" strokeWidth={2} />
          <text x={572} y={y + 7}>
            {label}
          </text>
        </g>
      ))}
      <rect x={60} y={165} width={210} height={170} className="fill-paper" strokeWidth={2} />
      <text x={165} y={235} textAnchor="middle" className="font-semibold">
        Monietab
      </text>
      <text x={165} y={285} textAnchor="middle">
        Zustand
      </text>
    </Schematic>
  );
}
