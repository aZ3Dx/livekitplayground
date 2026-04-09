"use client";

import { useEffect, useRef } from "react";
import type { RobotState } from "@/types";

interface ClawCanvasProps {
  robotState: RobotState;
}

const SIZE = 300;
const PADDING = 24;
const INNER = SIZE - PADDING * 2;
const CLAW_RADIUS = 12;
const GRID_CELLS = 6;

const DETECTION_RADIUS = 0.1;

function draw(ctx: CanvasRenderingContext2D, robotState: RobotState) {
  const { x, y, clawState, atBoundary, itemDetected, lastGrabResult, items } =
    robotState;
  ctx.clearRect(0, 0, SIZE, SIZE);

  // Grid
  ctx.strokeStyle = "#27272a";
  ctx.lineWidth = 1;
  const cellSize = INNER / GRID_CELLS;
  for (let i = 0; i <= GRID_CELLS; i++) {
    const pos = PADDING + i * cellSize;
    ctx.beginPath();
    ctx.moveTo(pos, PADDING);
    ctx.lineTo(pos, PADDING + INNER);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(PADDING, pos);
    ctx.lineTo(PADDING + INNER, pos);
    ctx.stroke();
  }

  // Boundary — turns amber when claw is at the wall
  ctx.strokeStyle = atBoundary ? "#f59e0b" : "#52525b";
  ctx.lineWidth = 2;
  ctx.strokeRect(PADDING, PADDING, INNER, INNER);

  // Claw position in canvas coords
  const cx = PADDING + x * INNER;
  const cy = PADDING + y * INNER;

  // Crosshair
  ctx.strokeStyle = "#3f3f46";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(PADDING, cy);
  ctx.lineTo(PADDING + INNER, cy);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, PADDING);
  ctx.lineTo(cx, PADDING + INNER);
  ctx.stroke();
  ctx.setLineDash([]);

  // Claw indicator based on state
  ctx.lineWidth = 2;

  if (clawState === "idle") {
    // Open circle
    ctx.strokeStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(cx, cy, CLAW_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
  } else if (clawState === "lowered") {
    // Open circle + downward arrow
    ctx.strokeStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(cx, cy, CLAW_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    const arrowY = cy + CLAW_RADIUS + 4;
    ctx.beginPath();
    ctx.moveTo(cx, arrowY);
    ctx.lineTo(cx, arrowY + 10);
    ctx.moveTo(cx - 5, arrowY + 6);
    ctx.lineTo(cx, arrowY + 10);
    ctx.lineTo(cx + 5, arrowY + 6);
    ctx.stroke();
  } else if (clawState === "grabbing") {
    // Partially filled
    ctx.strokeStyle = "#f97316";
    ctx.fillStyle = "rgba(249, 115, 22, 0.4)";
    ctx.beginPath();
    ctx.arc(cx, cy, CLAW_RADIUS, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (clawState === "holding") {
    // Filled circle
    ctx.strokeStyle = "#22c55e";
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(cx, cy, CLAW_RADIUS, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Items — indigo diamonds, amber when claw is within detection radius
  for (const item of items) {
    const ix = PADDING + item.x * INNER;
    const iy = PADDING + item.y * INNER;
    const near =
      Math.hypot(item.x - x, item.y - y) <= DETECTION_RADIUS;
    ctx.fillStyle = near ? "#fbbf24" : "#6366f1";
    ctx.strokeStyle = near ? "#f59e0b" : "#4338ca";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ix, iy - 7);
    ctx.lineTo(ix + 7, iy);
    ctx.lineTo(ix, iy + 7);
    ctx.lineTo(ix - 7, iy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // State label
  ctx.fillStyle = "#a1a1aa";
  ctx.font = "11px monospace";
  ctx.textAlign = "left";
  ctx.fillText(clawState, PADDING + 4, PADDING + 14);

  // Sensor indicators — bottom-left
  const baseY = SIZE - PADDING + 6;
  ctx.font = "10px monospace";
  ctx.fillStyle = itemDetected ? "#fbbf24" : "#3f3f46";
  ctx.fillText("● ITEM", PADDING, baseY);
  ctx.fillStyle = atBoundary ? "#f87171" : "#3f3f46";
  ctx.fillText("● WALL", PADDING + 60, baseY);

  // Last grab result
  if (lastGrabResult) {
    ctx.font = "bold 12px monospace";
    ctx.fillStyle = lastGrabResult === "success" ? "#22c55e" : "#f87171";
    ctx.textAlign = "center";
    ctx.fillText(
      lastGrabResult === "success" ? "GRABBED!" : "MISSED",
      SIZE / 2,
      PADDING + 30
    );
    ctx.textAlign = "left";
  }
}

export function ClawCanvas({ robotState }: ClawCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    draw(ctx, robotState);
  }, [robotState]);

  return (
    <canvas
      ref={canvasRef}
      width={SIZE}
      height={SIZE}
      className="rounded-lg border border-zinc-700 bg-zinc-950"
    />
  );
}
