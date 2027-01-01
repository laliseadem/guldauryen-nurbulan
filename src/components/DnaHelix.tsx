export function DnaHelix({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Backbones */}
      <path
        d="M50 0 C50 70, 170 70, 170 140 C170 210, 50 210, 50 280 C50 350, 170 350, 170 420 C170 490, 50 490, 50 560"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeOpacity="0.35"
      />
      <path
        d="M170 0 C170 70, 50 70, 50 140 C50 210, 170 210, 170 280 C170 350, 50 350, 50 420 C50 490, 170 490, 170 560"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeOpacity="0.22"
      />

      {/* Base-pair rungs */}
      {[
        { y: 24, x1: 60, x2: 160 },
        { y: 50, x1: 82, x2: 138 },
        { y: 90, x1: 138, x2: 82 },
        { y: 116, x1: 160, x2: 60 },
        { y: 164, x1: 160, x2: 60 },
        { y: 190, x1: 138, x2: 82 },
        { y: 230, x1: 82, x2: 138 },
        { y: 256, x1: 60, x2: 160 },
        { y: 304, x1: 60, x2: 160 },
        { y: 330, x1: 82, x2: 138 },
        { y: 370, x1: 138, x2: 82 },
        { y: 396, x1: 160, x2: 60 },
        { y: 444, x1: 160, x2: 60 },
        { y: 470, x1: 138, x2: 82 },
        { y: 510, x1: 82, x2: 138 },
        { y: 536, x1: 60, x2: 160 },
      ].map((rung) => (
        <g key={rung.y}>
          <line
            x1={rung.x1}
            y1={rung.y}
            x2={rung.x2}
            y2={rung.y}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.2"
          />
          <circle
            cx={rung.x1}
            cy={rung.y}
            r="3.2"
            fill="currentColor"
            fillOpacity="0.38"
          />
          <circle
            cx={rung.x2}
            cy={rung.y}
            r="3.2"
            fill="currentColor"
            fillOpacity="0.24"
          />
        </g>
      ))}
    </svg>
  );
}
