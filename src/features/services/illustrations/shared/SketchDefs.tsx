interface SketchDefsProps {
  prefix: string;
}

export default function SketchDefs({ prefix }: SketchDefsProps) {
  return (
    <defs>
      <pattern
        id={`${prefix}-hatch`}
        width="6"
        height="6"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(228,228,231,0.14)" strokeWidth="0.75" />
      </pattern>

      <pattern
        id={`${prefix}-hatch-dense`}
        width="4"
        height="4"
        patternTransform="rotate(-45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="4" stroke="rgba(161,161,170,0.18)" strokeWidth="0.65" />
      </pattern>

      <pattern
        id={`${prefix}-hatch-emerald`}
        width="6"
        height="6"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(52,211,153,0.22)" strokeWidth="0.8" />
      </pattern>

      <pattern id={`${prefix}-draft-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
        <path
          d="M 32 0 L 0 0 0 32"
          fill="none"
          stroke="rgba(113,113,122,0.12)"
          strokeWidth="0.6"
        />
      </pattern>

      <marker
        id={`${prefix}-arrow`}
        viewBox="0 0 10 10"
        refX="7"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto-start-reverse"
      >
        <path d="M 1 2 L 8 5 L 1 8" fill="none" stroke="#34d399" strokeWidth="1.4" strokeLinecap="round" />
      </marker>
    </defs>
  );
}
