import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type AccentTone = "maple" | "cranberry" | "sage" | "gold" | "snow";

function toneFill(tone: AccentTone) {
  if (tone === "cranberry") return "var(--cranberry)";
  if (tone === "sage") return "var(--sage)";
  if (tone === "gold") return "var(--gold)";
  if (tone === "snow") return "var(--cream)";
  return "var(--maple)";
}

/** Six-point snowflake for Christmas atmosphere (decorative only). */
export function Snowflake({
  className,
  tone = "sage",
  style,
}: {
  className?: string;
  tone?: AccentTone;
  style?: CSSProperties;
}) {
  const fill = toneFill(tone);
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("pointer-events-none", className)}
      style={style}
      aria-hidden
    >
      <g fill="none" stroke={fill} strokeWidth="2.2" strokeLinecap="round">
        <path d="M32 6v52M10 19l44 26M10 45l44-26" />
        <path d="M32 14l-4 4m4-4 4 4M32 50l-4-4m4 4 4-4" />
        <path d="M16 22.5l5.5.5m-1-5.5.5 5.5M48 41.5l-5.5-.5m1 5.5-.5-5.5" />
        <path d="M16 41.5l5.5-.5m-1 5.5.5-5.5M48 22.5l-5.5.5m1-5.5-.5 5.5" />
      </g>
      <circle cx="32" cy="32" r="2.4" fill={fill} />
    </svg>
  );
}

/** @deprecated Prefer Snowflake for the Christmas season. */
export function MapleLeaf({
  className,
  tone = "maple",
}: {
  className?: string;
  tone?: AccentTone;
}) {
  return <Snowflake className={className} tone={tone} />;
}

/** @deprecated Prefer Snowflake for the Christmas season. */
export function HollySprig({
  className,
  tone = "sage",
}: {
  className?: string;
  tone?: AccentTone;
}) {
  return <Snowflake className={className} tone={tone} />;
}

export function WheatStem({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: AccentTone;
}) {
  return <Snowflake className={className} tone={tone} />;
}

/** Single elegant seasonal rule. */
export function HarvestStripe({ className }: { className?: string }) {
  return (
    <div className={cn("h-1 w-full bg-cranberry", className)} aria-hidden />
  );
}

const FALLING_FLAKES = [
  { left: "6%", size: "size-3", duration: "14s", delay: "0s", tone: "sage" as const },
  { left: "18%", size: "size-4", duration: "18s", delay: "2s", tone: "gold" as const },
  { left: "31%", size: "size-3", duration: "12s", delay: "5s", tone: "sage" as const },
  { left: "44%", size: "size-5", duration: "20s", delay: "1s", tone: "maple" as const },
  { left: "57%", size: "size-3", duration: "15s", delay: "7s", tone: "gold" as const },
  { left: "69%", size: "size-4", duration: "17s", delay: "3.5s", tone: "sage" as const },
  { left: "82%", size: "size-3", duration: "13s", delay: "6s", tone: "maple" as const },
  { left: "91%", size: "size-4", duration: "19s", delay: "4s", tone: "gold" as const },
];

export function HarvestBackdrop({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      {FALLING_FLAKES.map((flake) => (
        <Snowflake
          key={flake.left}
          tone={flake.tone}
          className={cn(
            "absolute top-0 opacity-40 motion-safe:animate-snowfall",
            flake.size,
          )}
          style={{
            left: flake.left,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}

export function SnowfallBackdrop({ className }: { className?: string }) {
  return <HarvestBackdrop className={className} />;
}
