"use client";

import { Pause, Play } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useMeltingField } from "./use-melting-field";

const INITIAL_HEAT = 50;

function describeHeat(heat: number): string {
  if (heat < 25) return "Cold, almost all crystal";
  if (heat > 75) return "Hot, almost all fluid";
  return "Part crystal, part fluid";
}

/** The particle simulation with its controls, filling its container. More heat moves the melting line back. */
export function MeltingFieldDemo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [heat, setHeat] = useState(INITIAL_HEAT);
  const reducedMotion = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const playing = choice === null ? !reducedMotion : choice === "play";
  const sliderId = useId();

  useMeltingField({ canvas, front: 1 - heat / 100, playing });

  const PlaybackIcon = playing ? Pause : Play;

  return (
    <div className="flex h-full flex-col">
      <div className="relative flex-1">
        <canvas
          ref={canvas}
          role="img"
          aria-label="A live simulation of particles. At one end they sit in an ordered crystal; at the other they have melted and move freely. One is marked in red with the path it has taken."
          className="absolute inset-0 size-full text-ink caret-accent"
        />
      </div>
      <div className="wrap flex items-center gap-x-5 border-b border-rule text-caption text-muted">
        <button
          type="button"
          onClick={() => setChoice(playing ? "pause" : "play")}
          aria-label={playing ? "Pause the simulation" : "Run the simulation"}
          className="-ml-3 grid size-11 shrink-0 place-items-center transition-colors hover:text-ink"
        >
          <PlaybackIcon aria-hidden className="size-4" strokeWidth={1.75} />
        </button>
        <label htmlFor={sliderId}>Temperature</label>
        <input
          id={sliderId}
          type="range"
          min={5}
          max={95}
          value={heat}
          onChange={(event) => setHeat(event.target.valueAsNumber)}
          aria-valuetext={describeHeat(heat)}
          className="slider min-w-0 flex-1 sm:max-w-56"
        />
        <span aria-hidden className="ml-auto hidden sm:block">
          {describeHeat(heat)}
        </span>
      </div>
    </div>
  );
}
