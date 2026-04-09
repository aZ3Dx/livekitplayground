"use client";

import { useRobotState } from "@/hooks/use-robot-state";
import { PositionDisplay } from "./position-display";

export function RobotView() {
  const { robotState } = useRobotState();

  return (
    <div className="flex flex-col items-center gap-2">
      <h2 className="text-lg font-semibold">Claw Position</h2>
      <PositionDisplay x={robotState.x} y={robotState.y} />
    </div>
  );
}
