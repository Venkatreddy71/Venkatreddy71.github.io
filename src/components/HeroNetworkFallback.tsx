interface HeroNetworkFallbackProps {
  reason?: 'no-webgl' | 'reduced-motion' | 'loading';
}

const NODES = [
  { x: 160, y: 65, accent: 'secondary' },
  { x: 245, y: 100, accent: 'primary' },
  { x: 280, y: 185, accent: 'secondary' },
  { x: 235, y: 265, accent: 'primary' },
  { x: 145, y: 285, accent: 'primary' },
  { x: 75, y: 230, accent: 'secondary' },
  { x: 65, y: 135, accent: 'primary' },
  { x: 175, y: 165, accent: 'secondary' },
  { x: 120, y: 115, accent: 'primary' },
  { x: 215, y: 195, accent: 'primary' },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
  [0, 8],
  [8, 6],
  [8, 7],
  [1, 7],
  [7, 9],
  [9, 2],
  [9, 3],
  [7, 4],
  [5, 7],
];

export function HeroNetworkFallback({ reason = 'loading' }: HeroNetworkFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      role="img"
      aria-label="Abstract network topology sphere representing distributed systems and computer networks"
    >
      <svg
        viewBox="0 0 340 340"
        className="h-full max-h-[380px] w-full max-w-[380px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="heroSphereGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.16" />
            <stop offset="65%" stopColor="var(--accent-secondary)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="170" cy="170" r="145" fill="url(#heroSphereGlow)" />

        {/* Wireframe Latitude / Longitude Rings */}
        <circle
          cx="170"
          cy="170"
          r="118"
          stroke="var(--accent-primary)"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <ellipse
          cx="170"
          cy="170"
          rx="118"
          ry="46"
          stroke="var(--accent-secondary)"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="170"
          cy="170"
          rx="52"
          ry="118"
          stroke="var(--accent-primary)"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <ellipse
          cx="170"
          cy="170"
          rx="95"
          ry="118"
          transform="rotate(28 170 170)"
          stroke="var(--text-secondary)"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Interconnected Network Links */}
        {EDGES.map(([a, b], idx) => (
          <line
            key={idx}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="var(--accent-primary)"
            strokeOpacity="0.4"
            strokeWidth="1.1"
          />
        ))}

        {/* Network Nodes */}
        {NODES.map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.x}
              cy={node.y}
              r="7.5"
              fill={node.accent === 'secondary' ? 'var(--accent-secondary)' : 'var(--accent-primary)'}
              fillOpacity="0.16"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="3.2"
              fill={node.accent === 'secondary' ? 'var(--accent-secondary)' : 'var(--accent-primary)'}
            />
          </g>
        ))}
      </svg>

      {reason !== 'loading' && (
        <span className="sr-only">
          Static vector topology view active ({reason === 'reduced-motion' ? 'reduced motion enabled' : 'WebGL fallback'}).
        </span>
      )}
    </div>
  );
}
