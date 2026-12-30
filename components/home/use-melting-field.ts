"use client";

import { type RefObject, useEffect, useRef } from "react";
import { MeltingField } from "@/lib/simulation/melting-field";
import { type FieldColors, type FieldDirection, FieldRenderer } from "./field-renderer";

const PIXELS_PER_SIGMA = 21;
const WARM_UP_STEPS = 200;
const STEPS_PER_FRAME = 5;
/** Slow devices take fewer steps per frame, so the field slows down and the page does not. */
const STEP_BUDGET_MS = 4;
const FRAME_INTERVAL = 1000 / 60;
const MAX_PIXEL_RATIO = 2;

interface MeltingFieldOptions {
  canvas: RefObject<HTMLCanvasElement | null>;
  front: number;
  playing: boolean;
}

/** Runs the simulation on a canvas, resting whenever it is paused or out of view. */
export function useMeltingField({ canvas, front, playing }: MeltingFieldOptions): void {
  const settings = useRef({ front, playing });
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { front, playing };
    wake.current();
  }, [front, playing]);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    let field: MeltingField | null = null;
    let renderer: FieldRenderer | null = null;
    let colors = readColors(element);
    let frame = 0;
    let lastFrame = 0;
    let visible = true;

    const tick = (time: number) => {
      frame = 0;
      if (!field || !renderer) return;
      // Faster displays skip frames, so the field moves at one speed everywhere.
      if (time - lastFrame >= FRAME_INTERVAL - 2) {
        lastFrame = time;
        field.front = settings.current.front;
        stepWithinBudget(field);
        renderer.recordTrail();
        renderer.draw(colors);
      }
      schedule();
    };

    const schedule = () => {
      if (frame === 0 && visible && settings.current.playing) {
        frame = requestAnimationFrame(tick);
      }
    };

    const rebuild = () => {
      const { width, height } = element.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const direction: FieldDirection = width > height * 1.4 ? "right" : "down";
      const [length, breadth] = direction === "right" ? [width, height] : [height, width];
      field = new MeltingField({
        length: length / PIXELS_PER_SIGMA,
        breadth: breadth / PIXELS_PER_SIGMA,
        front: settings.current.front,
      });
      renderer = new FieldRenderer({ context, field, direction, width, height });
      for (let n = 0; n < WARM_UP_STEPS; n++) {
        field.step();
        if (n % STEPS_PER_FRAME === 0) renderer.recordTrail();
      }
      renderer.draw(colors);
      schedule();
    };

    const resizing = new ResizeObserver(rebuild);
    const viewing = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const theming = new MutationObserver(() => {
      colors = readColors(element);
      renderer?.draw(colors);
    });

    wake.current = schedule;
    resizing.observe(element);
    viewing.observe(element);
    theming.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      viewing.disconnect();
      theming.disconnect();
      wake.current = () => {};
    };
  }, [canvas]);
}

function stepWithinBudget(field: MeltingField): void {
  const deadline = performance.now() + STEP_BUDGET_MS;
  for (let n = 0; n < STEPS_PER_FRAME; n++) {
    field.step();
    if (performance.now() > deadline) return;
  }
}

/** Canvas can't use CSS variables, so the element carries both theme colours for it. */
function readColors(element: HTMLElement): FieldColors {
  const style = getComputedStyle(element);
  return { ink: style.color, accent: style.caretColor };
}
