"use client";

import { useRemoteParticipants } from "@livekit/components-react";
import { TELEOPERATOR_IDENTITY } from "@/consts";
import { useRobotState } from "@/hooks/use-robot-state";
import { ClawCanvas } from "./claw-canvas";
import { PositionDisplay } from "./position-display";

export function RobotView() {
  const { robotState } = useRobotState();
  const remoteParticipants = useRemoteParticipants();
  const teleoperatorConnected = remoteParticipants.some(
    (p) => p.identity === TELEOPERATOR_IDENTITY
  );

  return (
    <div className="flex flex-col items-center gap-2">
      {!teleoperatorConnected && (
        <p className="text-sm text-muted-foreground">Waiting for teleoperator...</p>
      )}
      <ClawCanvas robotState={robotState} />
      <PositionDisplay x={robotState.x} y={robotState.y} />
    </div>
  );
}
