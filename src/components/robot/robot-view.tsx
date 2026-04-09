"use client";

import { useRobotState } from "@/hooks/use-robot-state";
import { ClawCanvas } from "./claw-canvas";
import { PositionDisplay } from "./position-display";

export function RobotView() {
  const { robotState } = useRobotState();

  return (
    <div className="flex flex-col items-center gap-2">
      <ClawCanvas robotState={robotState} />
      <PositionDisplay x={robotState.x} y={robotState.y} />
    </div>
  );
}
