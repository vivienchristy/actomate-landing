import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  direction?: "horizontal" | "vertical";
  /** Reverse the loop direction. */
  reverse?: boolean;
  /** Seconds per full loop. */
  speed?: number;
  /** Gap between items in px (also used as the seam gap for a seamless loop). */
  gap?: number;
  className?: string;
};

export default function Marquee({
  children,
  direction = "horizontal",
  reverse = false,
  speed = 40,
  gap = 32,
  className = "",
}: MarqueeProps) {
  const isHorizontal = direction === "horizontal";

  // Each group carries a trailing gap so two stacked groups translate by exactly
  // -50% for a seamless loop.
  const groupStyle: CSSProperties = {
    display: "flex",
    flexShrink: 0,
    flexDirection: isHorizontal ? "row" : "column",
    gap: `${gap}px`,
    [isHorizontal ? "marginRight" : "marginBottom"]: `${gap}px`,
  };

  const group = <div style={groupStyle}>{children}</div>;

  return (
    <div
      className={`marquee-viewport overflow-hidden ${
        isHorizontal ? "w-full" : "h-full"
      } ${className}`}
    >
      <div
        className={`marquee-track flex ${
          isHorizontal ? "w-max flex-row" : "h-max flex-col"
        }`}
        style={{
          animationName: isHorizontal ? "marquee-x" : "marquee-y",
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {group}
        <div style={groupStyle} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
