const patterns = [
  {
    nodes: [
      [24, 70],
      [90, 24],
      [150, 55],
      [110, 110],
      [190, 100],
      [60, 130],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [0, 3],
      [2, 4],
      [3, 5],
      [2, 3],
    ],
  },
  {
    nodes: [
      [30, 40],
      [100, 30],
      [170, 60],
      [50, 100],
      [130, 120],
      [190, 40],
    ],
    edges: [
      [0, 1],
      [1, 5],
      [1, 2],
      [0, 3],
      [3, 4],
      [4, 2],
    ],
  },
  {
    nodes: [
      [20, 100],
      [70, 40],
      [130, 70],
      [180, 30],
      [150, 130],
      [90, 130],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
      [0, 5],
    ],
  },
];

export function ProjectGraphic({ index }: { index: number }) {
  const patternIndex = index % patterns.length;
  const pattern = patterns[patternIndex];

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-surface">
      <svg
        viewBox="0 0 210 150"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`dots-${index}`}
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="var(--line)" />
          </pattern>
        </defs>
        <rect width="210" height="150" fill={`url(#dots-${index})`} />
        {pattern.edges.map(([a, b], i) => (
          <line
            key={i}
            x1={pattern.nodes[a][0]}
            y1={pattern.nodes[a][1]}
            x2={pattern.nodes[b][0]}
            y2={pattern.nodes[b][1]}
            stroke="var(--signal)"
            strokeWidth="1"
            opacity="0.35"
          />
        ))}
        {pattern.nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 0 ? 4.5 : 3}
            fill={i === 0 ? "var(--signal)" : "var(--surface)"}
            stroke="var(--signal)"
            strokeWidth="1.4"
          />
        ))}
      </svg>
      <span className="absolute bottom-3 right-4 font-mono text-[11px] tracking-[0.1em] text-graphite">
        {String(patternIndex + 1).padStart(2, "0")} / {String(patterns.length).padStart(2, "0")}
      </span>
    </div>
  );
}
