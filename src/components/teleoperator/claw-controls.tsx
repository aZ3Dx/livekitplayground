"use client";

import { Button } from "@/components/ui/button";
import type { ClawAction, RobotState } from "@/types";

interface ClawControlsProps {
  onAction: (action: ClawAction) => void;
  robotState: RobotState;
}

export function ClawControls({ onAction, robotState }: ClawControlsProps) {
  const { clawState } = robotState;

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        disabled={clawState !== "idle"}
        onClick={() => onAction("lower")}
      >
        Lower Claw
      </Button>
      <Button
        variant="outline"
        disabled={clawState !== "lowered"}
        onClick={() => onAction("grab")}
      >
        Grab
      </Button>
      <Button
        variant="outline"
        disabled={clawState !== "lowered" && clawState !== "holding"}
        onClick={() => onAction("release")}
      >
        Release
      </Button>
    </div>
  );
}
