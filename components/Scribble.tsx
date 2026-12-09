import type { ReactNode } from "react";

/**
 * A hand-drawn crayon scribble behind a word (replaces the v2 mock's solid box).
 * Draws itself on load; static when reduced motion is on.
 */
export function Scribble({ children, color = "var(--dl-blue)" }: { children: ReactNode; color?: string }) {
  return (
    <span className="scribble">
      <svg className="scribble-svg" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true">
        <path
          pathLength={1}
          d="M6 62 C14 44 22 30 34 16 C30 38 28 56 30 76 C44 52 58 30 74 12 C70 38 66 58 66 80 C84 54 100 30 118 10 C114 36 110 58 110 80 C128 54 146 30 164 10 C160 36 156 58 156 80 C174 54 192 30 210 10 C206 36 202 58 202 80 C220 54 238 32 256 12 C252 36 248 56 248 78 C264 56 280 36 296 18 C294 38 292 54 294 70 C302 58 308 48 314 40"
          fill="none"
          stroke={color}
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="scribble-word">{children}</span>
    </span>
  );
}
