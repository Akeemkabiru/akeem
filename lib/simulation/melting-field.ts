import { EQUILIBRIUM_DISTANCE, forceOverDistance } from "./lennard-jones";
import { createGaussian, createRandom } from "./random";

const TIME_STEP = 0.006;
const CUTOFF = 2.5;
const FRICTION = 1;
const COLD = 0.12;
const HOT = 0.85;
/** Width of the cold-to-hot transition, as a fraction of the field's length. */
const FRONT_WIDTH = 0.18;
/** Share of lattice sites left empty on the hot side, giving the fluid room to move. */
const HOT_VACANCY = 0.3;
const SEED = 2027;

type PairVisitor = (
  i: number,
  j: number,
  du: number,
  dv: number,
  distanceSquared: number,
) => void;

interface MeltingFieldOptions {
  /** Approximate extent along the temperature gradient, in σ. */
  length: number;
  /** Approximate extent across it, in σ. Rounded to a whole number of lattice rows. */
  breadth: number;
  /** Where the crystal gives way to fluid, from 0 (all fluid) to 1 (all crystal). */
  front: number;
}

/**
 * Two-dimensional Lennard-Jones particles, cold at one end and hot at the other.
 *
 * `u` runs along the temperature gradient between two walls; `v` runs across it
 * and is periodic. Motion is velocity Verlet with a Langevin thermostat whose
 * target temperature depends on `u`.
 */
export class MeltingField {
  readonly length: number;
  readonly breadth: number;
  readonly count: number;
  readonly u: Float64Array;
  readonly v: Float64Array;
  front: number;

  private readonly velocityU: Float64Array;
  private readonly velocityV: Float64Array;
  private readonly forceU: Float64Array;
  private readonly forceV: Float64Array;
  private readonly cellsU: number;
  private readonly cellsV: number;
  private readonly cellHead: Int32Array;
  private readonly cellNext: Int32Array;
  private readonly gaussian: () => number;

  constructor({ length, breadth, front }: MeltingFieldOptions) {
    const random = createRandom(SEED);
    this.gaussian = createGaussian(random);
    this.front = front;

    const spacing = EQUILIBRIUM_DISTANCE;
    const rowHeight = (spacing * Math.sqrt(3)) / 2;
    // Alternate rows are offset, so the periodic direction needs an even count.
    const rows = Math.max(10, 2 * Math.round(breadth / rowHeight / 2));
    const columns = Math.max(8, Math.floor(length / spacing));
    this.breadth = rows * rowHeight;
    this.length = columns * spacing;

    const u: number[] = [];
    const v: number[] = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const siteU = (column + (row % 2 === 0 ? 0.25 : 0.75)) * spacing;
        if (siteU / this.length > front && random() < HOT_VACANCY) continue;
        u.push(siteU);
        v.push((row + 0.5) * rowHeight);
      }
    }

    this.count = u.length;
    this.u = Float64Array.from(u);
    this.v = Float64Array.from(v);
    this.velocityU = new Float64Array(this.count);
    this.velocityV = new Float64Array(this.count);
    this.forceU = new Float64Array(this.count);
    this.forceV = new Float64Array(this.count);

    this.cellsU = Math.max(1, Math.floor(this.length / CUTOFF));
    this.cellsV = Math.floor(this.breadth / CUTOFF);
    this.cellHead = new Int32Array(this.cellsU * this.cellsV);
    this.cellNext = new Int32Array(this.count);

    for (let i = 0; i < this.count; i++) {
      const spread = Math.sqrt(this.targetTemperature(this.u[i]));
      this.velocityU[i] = spread * this.gaussian();
      this.velocityV[i] = spread * this.gaussian();
    }
    this.computeForces();
  }

  /** Visits each pair closer than `range` (at most the interaction cutoff) once. */
  forEachPair(range: number, visit: PairVisitor): void {
    const { cellsU, cellsV, cellHead, cellNext } = this;
    for (let cu = 0; cu < cellsU; cu++) {
      for (let cv = 0; cv < cellsV; cv++) {
        for (let i = cellHead[cu * cellsV + cv]; i !== -1; i = cellNext[i]) {
          // Half of the neighbouring cells, so no pair is seen twice.
          this.visitCell(i, cellNext[i], range, visit);
          const up = (cv + 1) % cellsV;
          const down = (cv + cellsV - 1) % cellsV;
          this.visitCell(i, cellHead[cu * cellsV + up], range, visit);
          if (cu + 1 < cellsU) {
            const next = (cu + 1) * cellsV;
            this.visitCell(i, cellHead[next + cv], range, visit);
            this.visitCell(i, cellHead[next + up], range, visit);
            this.visitCell(i, cellHead[next + down], range, visit);
          }
        }
      }
    }
  }

  private visitCell(i: number, first: number, range: number, visit: PairVisitor): void {
    const { u, v, breadth, cellNext } = this;
    const rangeSquared = range * range;
    for (let j = first; j !== -1; j = cellNext[j]) {
      const du = u[i] - u[j];
      let dv = v[i] - v[j];
      dv -= breadth * Math.round(dv / breadth);
      const distanceSquared = du * du + dv * dv;
      if (distanceSquared < rangeSquared) visit(i, j, du, dv, distanceSquared);
    }
  }

  private targetTemperature(u: number): number {
    const t = (u / this.length - this.front) / FRONT_WIDTH + 0.5;
    const clamped = Math.min(1, Math.max(0, t));
    return COLD + (HOT - COLD) * clamped * clamped * (3 - 2 * clamped);
  }

  step(): void {
    const { u, v, velocityU, velocityV, forceU, forceV, count, length, breadth } = this;
    const damping = Math.exp(-FRICTION * TIME_STEP);
    const half = TIME_STEP / 2;

    for (let i = 0; i < count; i++) {
      const kick = Math.sqrt(this.targetTemperature(u[i]) * (1 - damping * damping));
      velocityU[i] = (velocityU[i] + half * forceU[i]) * damping + kick * this.gaussian();
      velocityV[i] = (velocityV[i] + half * forceV[i]) * damping + kick * this.gaussian();
      u[i] += velocityU[i] * TIME_STEP;
      v[i] += velocityV[i] * TIME_STEP;

      if (u[i] < 0) {
        u[i] = -u[i];
        velocityU[i] = Math.abs(velocityU[i]);
      } else if (u[i] > length) {
        u[i] = 2 * length - u[i];
        velocityU[i] = -Math.abs(velocityU[i]);
      }
      v[i] -= breadth * Math.floor(v[i] / breadth);
    }

    this.computeForces();

    for (let i = 0; i < count; i++) {
      velocityU[i] += half * forceU[i];
      velocityV[i] += half * forceV[i];
    }
  }

  private computeForces(): void {
    this.sortIntoCells();
    const { forceU, forceV } = this;
    forceU.fill(0);
    forceV.fill(0);
    this.forEachPair(CUTOFF, (i, j, du, dv, distanceSquared) => {
      const scale = forceOverDistance(distanceSquared);
      forceU[i] += scale * du;
      forceV[i] += scale * dv;
      forceU[j] -= scale * du;
      forceV[j] -= scale * dv;
    });
  }

  private sortIntoCells(): void {
    const { u, v, count, length, breadth, cellsU, cellsV, cellHead, cellNext } = this;
    cellHead.fill(-1);
    for (let i = 0; i < count; i++) {
      const cu = Math.min(cellsU - 1, Math.floor((u[i] / length) * cellsU));
      const cv = Math.min(cellsV - 1, Math.floor((v[i] / breadth) * cellsV));
      const cell = cu * cellsV + cv;
      cellNext[i] = cellHead[cell];
      cellHead[cell] = i;
    }
  }
}
