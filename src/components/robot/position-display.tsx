"use client";

interface PositionDisplayProps {
  x: number;
  y: number;
}

export function PositionDisplay({ x, y }: PositionDisplayProps) {
  return (
    <div className="font-mono text-sm">
      <div>X: {x.toFixed(2)}</div>
      <div>Y: {y.toFixed(2)}</div>
    </div>
  );
}
