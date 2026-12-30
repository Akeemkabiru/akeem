import type { MeltingField } from "@/lib/simulation/melting-field";

const BOND_RANGE = 1.45;
const TRAIL_LENGTH = 1200;
const TRAIL_SEGMENTS = 8;

export interface FieldColors {
  ink: string;
  accent: string;
}

/** `right` melts across the canvas, `down` melts from top to bottom. */
export type FieldDirection = "right" | "down";

interface FieldRendererOptions {
  context: CanvasRenderingContext2D;
  field: MeltingField;
  direction: FieldDirection;
  width: number;
  height: number;
}

/** Draws a field to a canvas and remembers the path of one tagged particle. */
export class FieldRenderer {
  private readonly context: CanvasRenderingContext2D;
  private readonly field: MeltingField;
  private readonly direction: FieldDirection;
  private readonly width: number;
  private readonly height: number;
  private readonly scaleU: number;
  private readonly scaleV: number;
  private readonly tagged: number;
  private readonly trail: { u: number; v: number }[] = [];

  constructor({ context, field, direction, width, height }: FieldRendererOptions) {
    this.context = context;
    this.field = field;
    this.direction = direction;
    this.width = width;
    this.height = height;
    this.scaleU = (direction === "right" ? width : height) / field.length;
    this.scaleV = (direction === "right" ? height : width) / field.breadth;
    this.tagged = findNearest(field, field.length * 0.72, field.breadth * 0.5);
  }

  recordTrail(): void {
    this.trail.push({ u: this.field.u[this.tagged], v: this.field.v[this.tagged] });
    if (this.trail.length > TRAIL_LENGTH) this.trail.shift();
  }

  draw(colors: FieldColors): void {
    const { context, width, height } = this;
    context.clearRect(0, 0, width, height);
    this.drawBonds(colors.ink);
    this.drawParticles(colors.ink);
    this.drawTrail(colors.accent);
    context.globalAlpha = 1;
  }

  private x(u: number, v: number): number {
    return this.direction === "right" ? u * this.scaleU : v * this.scaleV;
  }

  private y(u: number, v: number): number {
    return this.direction === "right" ? v * this.scaleV : u * this.scaleU;
  }

  private drawBonds(ink: string): void {
    const { context, field } = this;
    context.strokeStyle = ink;
    context.globalAlpha = 0.28;
    context.lineWidth = 1;
    context.beginPath();
    field.forEachPair(BOND_RANGE, (i, _j, du, dv) => {
      const u = field.u[i];
      const v = field.v[i];
      context.moveTo(this.x(u, v), this.y(u, v));
      context.lineTo(this.x(u - du, v - dv), this.y(u - du, v - dv));
    });
    context.stroke();
  }

  private drawParticles(ink: string): void {
    const { context, field } = this;
    const radius = this.scaleV * 0.14;
    context.fillStyle = ink;
    context.globalAlpha = 1;
    context.beginPath();
    for (let i = 0; i < field.count; i++) {
      if (i === this.tagged) continue;
      const x = this.x(field.u[i], field.v[i]);
      const y = this.y(field.u[i], field.v[i]);
      context.moveTo(x + radius, y);
      context.arc(x, y, radius, 0, Math.PI * 2);
    }
    context.fill();
  }

  private drawTrail(accent: string): void {
    const { context, field, trail } = this;
    context.strokeStyle = accent;
    context.fillStyle = accent;
    context.lineWidth = 1.75;
    context.lineJoin = "round";

    const perSegment = Math.ceil(trail.length / TRAIL_SEGMENTS);
    for (let segment = 0; segment < TRAIL_SEGMENTS; segment++) {
      const start = segment * perSegment;
      const end = Math.min(trail.length - 1, start + perSegment);
      context.globalAlpha = (segment + 1) / TRAIL_SEGMENTS;
      context.beginPath();
      for (let n = start; n <= end; n++) {
        const { u, v } = trail[n];
        // Crossing the periodic edge is a jump on screen, not a line to draw.
        const wrapped = n > start && Math.abs(v - trail[n - 1].v) > field.breadth / 2;
        if (n === start || wrapped) context.moveTo(this.x(u, v), this.y(u, v));
        else context.lineTo(this.x(u, v), this.y(u, v));
      }
      context.stroke();
    }

    context.globalAlpha = 1;
    context.beginPath();
    const u = field.u[this.tagged];
    const v = field.v[this.tagged];
    context.arc(this.x(u, v), this.y(u, v), this.scaleV * 0.3, 0, Math.PI * 2);
    context.fill();
  }
}

function findNearest(field: MeltingField, u: number, v: number): number {
  let nearest = 0;
  let shortest = Infinity;
  for (let i = 0; i < field.count; i++) {
    const distance = Math.hypot(field.u[i] - u, field.v[i] - v);
    if (distance < shortest) {
      shortest = distance;
      nearest = i;
    }
  }
  return nearest;
}
