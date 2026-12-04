// Kolam-inspired geometric divider
// Based on traditional South Indian floor art patterns
//
// Glow (added 2026-12-04, user's request, on every page that uses this
// divider): blue light starts on the middle diamond and spreads out to both
// ends, fading as it goes, every 4 seconds. Hidden when the visitor's device
// asks for reduced motion.
//
// How: two "bands" (soft-edged windows) start together over the middle and
// slide out left and right. Each band holds a blue copy of the pattern that
// slides the opposite way by the same amount, so the pattern stays still and
// only the lit window moves. Only transform and opacity are animated, which
// the browser runs smoothly off the main thread (the first version animated
// the mask position and stuttered, user 2026-12-04: "it hangs when it starts").

const KolamMobile = ({ className }) => (
  <svg
    width="80"
    height="20"
    viewBox="0 0 80 20"
    fill="none"
    className={`sm:hidden ${className}`}
    aria-hidden="true"
  >
    {/* Central diamond */}
    <path
      d="M40 4L46 10L40 16L34 10Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
    />
    {/* Left line */}
    <line x1="0" y1="10" x2="30" y2="10" stroke="currentColor" strokeWidth="0.5" />
    {/* Right line */}
    <line x1="50" y1="10" x2="80" y2="10" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

const KolamDesktop = ({ className }) => (
  <svg
    width="120"
    height="24"
    viewBox="0 0 120 24"
    fill="none"
    className={`hidden sm:block ${className}`}
    aria-hidden="true"
  >
    {/* Central diamond */}
    <path
      d="M60 4L68 12L60 20L52 12Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
    />

    {/* Inner diamond */}
    <path
      d="M60 8L64 12L60 16L56 12Z"
      stroke="currentColor"
      strokeWidth="0.75"
      fill="none"
    />

    {/* Left pattern */}
    <path
      d="M44 12L48 8M44 12L48 16M44 12L36 12"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="36" cy="12" r="2" stroke="currentColor" strokeWidth="0.75" fill="none" />
    <circle cx="28" cy="12" r="1.5" stroke="currentColor" strokeWidth="0.5" fill="none" />

    {/* Extended left line */}
    <line x1="0" y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="0.5" />

    {/* Right pattern (mirrored) */}
    <path
      d="M76 12L72 8M76 12L72 16M76 12L84 12"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="84" cy="12" r="2" stroke="currentColor" strokeWidth="0.75" fill="none" />
    <circle cx="92" cy="12" r="1.5" stroke="currentColor" strokeWidth="0.5" fill="none" />

    {/* Extended right line */}
    <line x1="96" y1="12" x2="120" y2="12" stroke="currentColor" strokeWidth="0.5" />

    {/* Corner dots */}
    <circle cx="60" cy="4" r="1" fill="currentColor" opacity="0.5" />
    <circle cx="60" cy="20" r="1" fill="currentColor" opacity="0.5" />
  </svg>
);

const KolamBoth = () => (
  <>
    <KolamMobile />
    <KolamDesktop />
  </>
);

export default function KolamDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center py-4 sm:py-8 ${className}`}>
      {/* flex (not block) so the divider keeps exactly its old height */}
      <div className="relative flex">
        {/* Grey pattern (mobile: simplified, desktop: full) */}
        <KolamMobile className="text-hairline" />
        <KolamDesktop className="text-hairline" />

        {/* Blue glow on top */}
        <div className="kolam-glow absolute inset-0" aria-hidden="true">
          <div className="kolam-band kolam-band-left">
            <div className="kolam-band-inner text-soket-blue">
              <KolamBoth />
            </div>
          </div>
          <div className="kolam-band kolam-band-right">
            <div className="kolam-band-inner text-soket-blue">
              <KolamBoth />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* All parts share one 4 s timeline, starting 0.8 s after load. */
        .kolam-glow {
          opacity: 0;
          animation: kolam-fade 4s linear 0.8s infinite;
        }
        /* A band is 40% of the divider wide, centred to start with. */
        .kolam-band {
          position: absolute;
          top: -6px;
          bottom: -6px;
          left: 30%;
          width: 40%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 35%,
            #000 65%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            #000 35%,
            #000 65%,
            transparent
          );
          animation: 4s cubic-bezier(0.45, 0, 0.55, 1) 0.8s infinite;
        }
        .kolam-band-left {
          animation-name: kolam-band-left;
        }
        .kolam-band-right {
          animation-name: kolam-band-right;
        }
        /* Inside a band: the pattern at full divider width (250% of the
           band), lined up with the grey one underneath. */
        .kolam-band-inner {
          position: absolute;
          top: 6px;
          bottom: 6px;
          left: -75%;
          width: 250%;
          display: flex;
          filter: drop-shadow(0 0 3px rgba(27, 65, 255, 0.8));
          animation: 4s cubic-bezier(0.45, 0, 0.55, 1) 0.8s infinite;
        }
        .kolam-band-left .kolam-band-inner {
          animation-name: kolam-inner-left;
        }
        .kolam-band-right .kolam-band-inner {
          animation-name: kolam-inner-right;
        }
        /* Band moves 150% of its width (60% of the divider): from the
           middle to just past the end. The inner pattern moves back by the
           same distance (60% of its own width), so it stays in place. */
        @keyframes kolam-band-left {
          0% {
            transform: translateX(0);
          }
          75%,
          100% {
            transform: translateX(-150%);
          }
        }
        @keyframes kolam-inner-left {
          0% {
            transform: translateX(0);
          }
          75%,
          100% {
            transform: translateX(60%);
          }
        }
        @keyframes kolam-band-right {
          0% {
            transform: translateX(0);
          }
          75%,
          100% {
            transform: translateX(150%);
          }
        }
        @keyframes kolam-inner-right {
          0% {
            transform: translateX(0);
          }
          75%,
          100% {
            transform: translateX(-60%);
          }
        }
        /* Fade in on the middle, stay bright while spreading, fade out at
           the ends, then rest until the next round. */
        @keyframes kolam-fade {
          0% {
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          45% {
            opacity: 0.9;
          }
          75%,
          100% {
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .kolam-glow {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
