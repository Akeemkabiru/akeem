"use client";

import { type PointerEvent, useId, useState } from "react";
import {
  EQUILIBRIUM_DISTANCE,
  pairForce,
  pairPotential,
} from "@/lib/simulation/lennard-jones";

const DISTANCE = { min: 0.96, max: 2.5 };
const ENERGY = { min: -1.25, max: 1.5 };
const SAMPLES = 160;
const AT_REST = 0.05;

const toX = (distance: number) =>
  ((distance - DISTANCE.min) / (DISTANCE.max - DISTANCE.min)) * 100;
const toY = (energy: number) =>
  ((ENERGY.max - energy) / (ENERGY.max - ENERGY.min)) * 100;

const curve = Array.from({ length: SAMPLES + 1 }, (_, index) => {
  const distance = DISTANCE.min + (index / SAMPLES) * (DISTANCE.max - DISTANCE.min);
  return `${toX(distance).toFixed(2)},${toY(pairPotential(distance)).toFixed(2)}`;
}).join(" ");

function describeForce(force: number): string {
  if (Math.abs(force) < AT_REST) return "in balance";
  return force > 0 ? "pushing apart" : "pulling together";
}

const formatSigned = (value: number) =>
  value.toFixed(2).replace("-", "−").replace("−0.00", "0.00");

/** The Lennard-Jones curve with a pair of particles that can be moved along it. */
export function PotentialExplorer() {
  const [distance, setDistance] = useState(EQUILIBRIUM_DISTANCE);
  const sliderId = useId();
  const energy = pairPotential(distance);
  const force = pairForce(distance);

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (event.clientX - left) / width));
    setDistance(DISTANCE.min + fraction * (DISTANCE.max - DISTANCE.min));
  }

  return (
    <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <div>
        <p className="mb-2 text-caption text-muted">Energy (ε)</p>
        <div className="flex gap-3">
          <div aria-hidden className="relative w-5 text-caption text-muted">
            {[1, 0, -1].map((tick) => (
              <span
                key={tick}
                className="absolute right-0 -translate-y-1/2"
                style={{ top: `${toY(tick)}%` }}
              >
                {formatSigned(tick).replace(".00", "")}
              </span>
            ))}
          </div>
          <div
            onPointerMove={followPointer}
            className="relative h-64 flex-1 border-l border-ink sm:h-80"
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              role="img"
              aria-label="Energy against distance for two particles. It rises steeply when they are close, dips to minus one at 1.12 sigma, then climbs slowly back towards zero."
              className="absolute inset-0 size-full fill-none stroke-ink"
            >
              <path
                d={`M0 ${toY(0)}H100`}
                strokeOpacity={0.3}
                vectorEffect="non-scaling-stroke"
              />
              <polyline points={curve} strokeWidth={2} vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              aria-hidden
              className="absolute size-3.5 -translate-1/2 rounded-full bg-accent ring-3 ring-paper"
              style={{ left: `${toX(distance)}%`, top: `${toY(energy)}%` }}
            />
          </div>
        </div>
        <div className="mt-2 flex items-center gap-4 pl-8">
          <label htmlFor={sliderId} className="text-caption whitespace-nowrap text-muted">
            Distance (σ)
          </label>
          <input
            id={sliderId}
            type="range"
            min={DISTANCE.min}
            max={DISTANCE.max}
            step={0.01}
            value={distance}
            onChange={(event) => setDistance(event.target.valueAsNumber)}
            aria-valuetext={`${distance.toFixed(2)} sigma, energy ${energy.toFixed(2)}, ${describeForce(force)}`}
            className="slider min-w-0 flex-1"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8">
        <div aria-hidden className="relative h-16">
          {[-1, 1].map((side) => (
            <span
              key={side}
              className="absolute top-1/2 left-1/2 size-14 -translate-1/2 rounded-full border border-ink"
              style={{ marginLeft: `${(side * distance * 3.5) / 2}rem` }}
            />
          ))}
        </div>
        <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          <Reading numeric label="Distance" value={`${distance.toFixed(2)} σ`} />
          <Reading numeric label="Energy" value={`${formatSigned(energy)} ε`} />
          <Reading label="The pair is" value={describeForce(force)} />
        </dl>
      </div>
    </div>
  );
}

interface ReadingProps {
  label: string;
  value: string;
  numeric?: boolean;
}

function Reading({ label, value, numeric = false }: ReadingProps) {
  return (
    <div>
      <dt className="text-caption text-muted">{label}</dt>
      <dd className={`text-small ${numeric ? "font-mono" : ""}`}>{value}</dd>
    </div>
  );
}
