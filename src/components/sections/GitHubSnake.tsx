
type GitHubSnakeProps = {
  weekCount: number;
};

export function GitHubSnake({ weekCount }: GitHubSnakeProps) {
  if (weekCount <= 0) return null;

  const cellSize = 13;
  const gap = 4;
  const step = cellSize + gap;
  const duration = 72;
  const totalCells = weekCount * 7;

  const width = weekCount * step - gap;
  const height = 7 * step - gap;

  const points: string[] = [];

  for (let row = 0; row < 7; row++) {
    const direction = row % 2 === 0 ? 1 : -1;

    for (let index = 0; index < weekCount; index++) {
      const column =
        direction === 1 ? index : weekCount - 1 - index;

      const x = cellSize / 2 + column * step;
      const y = cellSize / 2 + row * step;

      points.push(`${x},${y}`);
    }
  }

  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point}`)
    .join(" ");

  return (
    <svg
      className="github-snake-overlay"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="github-snake-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Chemin invisible utilisé uniquement pour l'animation */}
      <path
        id="github-snake-path"
        d={path}
        fill="none"
        stroke="none"
      />

      {/* Corps du serpent */}
      {Array.from({ length: 6 }).map((_, index) => (
        <circle
          key={index}
          r={index === 0 ? 4.5 : 3.8}
          fill="var(--accent)"
          opacity={1 - index * 0.08}
          filter="url(#github-snake-glow)"
        >
          <animateMotion
            dur={`${duration}s`}
            repeatCount="indefinite"
            begin={`${-((index + 1) * duration) / totalCells}s`}
            calcMode="linear"
          >
            <mpath href="#github-snake-path" />
          </animateMotion>
        </circle>
      ))}

      {/* Tête du serpent */}
      <circle
        r="5.5"
        fill="var(--accent)"
        stroke="var(--surface)"
        strokeWidth="1.5"
        filter="url(#github-snake-glow)"
      >
        <animateMotion
          dur={`${duration}s`}
          repeatCount="indefinite"
          calcMode="linear"
        >
          <mpath href="#github-snake-path" />
        </animateMotion>
      </circle>
    </svg>
  );
}
