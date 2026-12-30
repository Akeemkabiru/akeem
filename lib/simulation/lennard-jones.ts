/**
 * The 12-6 Lennard-Jones pair potential in reduced units: distances in σ,
 * energies in ε. Its minimum, −1, sits at r = 2^(1/6).
 */
export const EQUILIBRIUM_DISTANCE = 2 ** (1 / 6);

export function pairPotential(distance: number): number {
  const inverse6 = distance ** -6;
  return 4 * (inverse6 * inverse6 - inverse6);
}

/** Force divided by distance, so callers can scale a displacement directly. Positive repels. */
export function forceOverDistance(distanceSquared: number): number {
  const inverse2 = 1 / distanceSquared;
  const inverse6 = inverse2 * inverse2 * inverse2;
  return 24 * inverse2 * inverse6 * (2 * inverse6 - 1);
}

export function pairForce(distance: number): number {
  return forceOverDistance(distance * distance) * distance;
}
