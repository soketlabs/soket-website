// A short streak of light that keeps travelling around a button's outline,
// once every 4 seconds. Used on the home page launch banner ("Read the EKA-1
// blog & report") and the Project EKA page ("EKA-1 Technical Report").
//
// Put it inside a button that has a 1px border and `relative` positioning:
// the streak sits exactly on that border. `color` is the streak's colour
// (white on dark backgrounds, Soket blue on light ones). Hidden when the
// visitor's device asks for reduced motion.
export default function TraceOutline({ color = "#fff" }) {
  return (
    <>
      <svg className="trace-outline" aria-hidden="true">
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          pathLength="100"
          style={{ stroke: color }}
        />
      </svg>
      <style jsx>{`
        .trace-outline {
          position: absolute;
          left: -1px;
          top: -1px;
          width: calc(100% + 2px);
          height: calc(100% + 2px);
          pointer-events: none;
        }
        .trace-outline rect {
          fill: none;
          stroke-width: 2;
          stroke-dasharray: 14 86;
          animation: trace-outline 4s linear infinite;
        }
        @keyframes trace-outline {
          from {
            stroke-dashoffset: 100;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .trace-outline {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
