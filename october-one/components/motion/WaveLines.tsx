// Two decorative sound lines that draw themselves as you scroll. Not connected to any audio.
const path = (phase: number) =>
  Array.from({ length: 241 }, (_, i) => {
    const t = i / 240;
    const y = 60 + Math.sin(t * Math.PI * 9 + phase) * Math.sin(t * Math.PI) ** 2 * (26 + 18 * Math.sin(t * Math.PI * 23 + phase));
    return `${i ? "L" : "M"}${(t * 1200).toFixed(0)} ${y.toFixed(1)}`;
  }).join("");

export function WaveLines() {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden className="waves">
      <path d={path(0)} pathLength={1} stroke="var(--color-violet)" />
      <path d={path(Math.PI)} pathLength={1} stroke="var(--color-red)" opacity=".7" />
    </svg>
  );
}
