import { useId } from "react";

interface LightStreakProps {
  radius: number;
  tailRadians: number;
  halfWidth: number;
}

// a comet along a circle: its head sits at the origin, the center of the circle below it
export default function LightStreak({
  radius,
  tailRadians,
  halfWidth,
}: LightStreakProps) {
  const gradientId = useId();
  const tailX = (-radius * Math.sin(tailRadians)).toFixed(2);
  const tailY = (radius * (1 - Math.cos(tailRadians))).toFixed(2);
  const arc = `${radius.toFixed(1)} ${radius.toFixed(1)} 0 0`;

  return (
    <>
      <linearGradient
        id={gradientId}
        gradientUnits="userSpaceOnUse"
        x1={tailX}
        y1={tailY}
        x2="0"
        y2="0"
      >
        <stop stopColor="var(--color-primary)" stopOpacity="0" />
        <stop offset="0.5" stopColor="var(--color-accent)" stopOpacity="0.45" />
        <stop offset="0.85" stopColor="var(--color-accent)" />
        <stop offset="1" stopColor="var(--color-flare)" />
      </linearGradient>
      <path
        fill={`url(#${gradientId})`}
        d={`M${tailX} ${tailY}A${arc} 1 0 ${-halfWidth}A${halfWidth} ${halfWidth} 0 0 1 0 ${halfWidth}A${arc} 0 ${tailX} ${tailY}Z`}
      />
    </>
  );
}
