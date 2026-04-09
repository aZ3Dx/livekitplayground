"use client";

import { useEffect, useRef } from "react";
import nipplejs from "nipplejs";

interface VirtualJoystickProps {
  onMove: (x: number, y: number) => void;
  onEnd: () => void;
}

const INTERVAL_MS = 50;

export function VirtualJoystick({ onMove, onEnd }: VirtualJoystickProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const vectorRef = useRef<{ x: number; y: number } | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onMoveRef = useRef(onMove);
  const onEndRef = useRef(onEnd);
  onMoveRef.current = onMove;
  onEndRef.current = onEnd;

  useEffect(() => {
    if (!zoneRef.current) return;

    const manager = nipplejs.create({
      zone: zoneRef.current,
      mode: "static",
      color: {
        front: "darkorange",
        back: "orange",
      },
      position: { left: "50%", top: "50%" },
      size: 120,
    });

    manager.on("start", () => {
      intervalRef.current = setInterval(() => {
        if (vectorRef.current) {
          onMoveRef.current(vectorRef.current.x, vectorRef.current.y);
        }
      }, INTERVAL_MS);
    });

    manager.on("move", (evt) => {
      vectorRef.current = { x: evt.data.vector.x, y: evt.data.vector.y };
    });

    manager.on("end", () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      vectorRef.current = null;
      onEndRef.current();
    });

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      manager.destroy();
    };
  }, []);

  return (
    <div
      ref={zoneRef}
      className="relative h-[150px] w-[150px] rounded-lg border border-dashed"
    />
  );
}
