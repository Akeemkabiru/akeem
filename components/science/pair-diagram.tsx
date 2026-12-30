const SIGMA = 40;
const CENTRE = { x: 120, y: 28 };
const MAX_ARROW = 26;

interface PairDiagramProps {
  /** Centre-to-centre distance, in σ. */
  distance: number;
  /** Positive pushes the pair apart, negative pulls it together, zero draws no arrows. */
  force: number;
}

/** Two particles to scale, with arrows that grow with the force between them. */
export function PairDiagram({ distance, force }: PairDiagramProps) {
  // Repulsion climbs without limit, so the arrows level off.
  const arrow = MAX_ARROW * Math.tanh(force / 2);

  return (
    <svg viewBox="0 0 240 56" aria-hidden className="h-14 w-full max-w-60 fill-none stroke-ink">
      {[-1, 1].map((side) => {
        const x = CENTRE.x + (side * distance * SIGMA) / 2;
        const tip = x + side * arrow;
        const head = Math.sign(arrow) * side * 5;
        return (
          <g key={side}>
            <circle cx={x} cy={CENTRE.y} r={SIGMA / 2} strokeWidth={1.25} />
            {force !== 0 && (
              <path
                d={`M${x} ${CENTRE.y}H${tip}M${tip - head} ${CENTRE.y - 4}L${tip} ${CENTRE.y}L${tip - head} ${CENTRE.y + 4}`}
                className="stroke-accent"
                strokeWidth={2}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
