"use client";

import { type PointerEvent, useId, useState } from "react";
import {
  EQUILIBRIUM_DISTANCE,
  pairForce,
  pairPotential,
} from "@/lib/simulation/lennard-jones";
import { PairDiagram } from "./pair-diagram";

const DISTANCE = { min: 0.96, max: 2.5 };
const ENERGY = { min: -1.25, max: 1.5 };
const ENERGY_TICKS = [1, 0, -1];
const DISTANCE_TICKS = [1, 1.5, 2, 2.5];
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
  if (Math.abs(force) < AT_REST) return "In balance";
  return force > 0 ? "Pushing apart" : "Pulling together";
}

const withMinus = (value: string) => value.replace("-", "−").replace("−0.00", "0.00");

/** The Lennard-Jones curve with a pair of particles that can be moved along it. */
export function PotentialExplorer() {
  const [distance, setDistance] = useState(EQUILIBRIUM_DISTANCE);
  const sliderId = useId();
  const energy = pairPotential(distance);
  const force = pairForce(distance);
  const isBalanced = Math.abs(force) < AT_REST;

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (event.clientX - left) / width));
    setDistance(DISTANCE.min + fraction * (DISTANCE.max - DISTANCE.min));
  }

  return (
    <div className="border border-rule">
      <div className="grid grid-cols-2 items-center gap-x-6 gap-y-5 border-b border-rule bg-sunk p-5 sm:grid-cols-[minmax(0,1fr)_auto_auto_9rem] sm:px-6">
        <div className="col-span-2 sm:col-span-1">
          <PairDiagram distance={distance} force={isBalanced ? 0 : force} />
        </div>
        <Reading label="Distance" value={`${distance.toFixed(2)} σ`} />
        <Reading label="Energy" value={`${withMinus(energy.toFixed(2))} ε`} />
        <p className="col-span-2 font-medium sm:col-span-1 sm:text-right">
          {describeForce(force)}
        </p>
      </div>

      <div className="p-5 sm:p-6">
        <p className="mb-3 text-caption text-muted">Energy of the pair, in ε</p>
        <div className="flex gap-3">
          <div aria-hidden className="relative w-5 text-caption text-muted">
            {ENERGY_TICKS.map((tick) => (
              <span
                key={tick}
                className="absolute right-0 -translate-y-1/2"
                style={{ top: `${toY(tick)}%` }}
              >
                {withMinus(String(tick))}
              </span>
            ))}
          </div>
          <div
            onPointerMove={followPointer}
            className="relative h-64 flex-1 border-b border-l border-ink sm:h-80"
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
              <path
                d={`M${toX(EQUILIBRIUM_DISTANCE)} ${toY(-1)}V100`}
                strokeOpacity={0.5}
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
              <polyline points={curve} strokeWidth={2} vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              aria-hidden
              className="absolute bottom-1.5 pl-3 text-caption text-muted"
              style={{ left: `${toX(EQUILIBRIUM_DISTANCE)}%` }}
            >
              Balance, at 1.12 σ
            </span>
            <span
              aria-hidden
              className="absolute size-3.5 -translate-1/2 rounded-full bg-accent ring-3 ring-paper"
              style={{ left: `${toX(distance)}%`, top: `${toY(energy)}%` }}
            />
          </div>
        </div>
        <div aria-hidden className="relative mt-2 ml-8 h-5 text-caption text-muted">
          {DISTANCE_TICKS.map((tick) => (
            <span
              key={tick}
              className="absolute -translate-x-1/2 last:-translate-x-full"
              style={{ left: `${toX(tick)}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
        <div className="mt-3 ml-8">
          <label htmlFor={sliderId} className="text-caption text-muted">
            Distance between them, in σ
          </label>
          <input
            id={sliderId}
            type="range"
            min={DISTANCE.min}
            max={DISTANCE.max}
            step={0.01}
            value={distance}
            onChange={(event) => setDistance(event.target.valueAsNumber)}
            aria-valuetext={`${distance.toFixed(2)} sigma, energy ${energy.toFixed(2)}, ${describeForce(force).toLowerCase()}`}
            className="slider block w-full"
          />
        </div>
      </div>
    </div>
  );
}

function Reading({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-small">
      <span className="block text-caption text-muted">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </p>
  );
}
