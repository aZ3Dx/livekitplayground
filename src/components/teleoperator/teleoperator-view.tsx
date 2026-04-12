"use client";

import { useCallback, useState } from "react";
import { useDataChannel, useRemoteParticipants } from "@livekit/components-react";
import { TOPIC_ROBOT_STATE } from "@/consts";
import { ROBOT_IDENTITY } from "@/consts";
import { decodeMessage } from "@/lib/utils";
import { useClawCommands } from "@/hooks/use-claw-commands";
import { ClawCanvas } from "@/components/robot/claw-canvas";
import { PositionDisplay } from "@/components/robot/position-display";
import { ClawControls } from "./claw-controls";
import dynamic from "next/dynamic";
const VirtualJoystick = dynamic(
  () => import("./virtual-joystick").then((m) => ({ default: m.VirtualJoystick })),
  { ssr: false }
);
import type { RobotState } from "@/types";

const INITIAL_STATE: RobotState = {
  x: 0.5,
  y: 0.5,
  clawState: "idle",
  atBoundary: false,
  itemDetected: false,
  lastGrabResult: null,
  items: [],
};

export function TeleoperatorView() {
  const { sendJoystick, sendClawAction } = useClawCommands();
  const [robotState, setRobotState] = useState<RobotState>(INITIAL_STATE);
  const remoteParticipants = useRemoteParticipants();
  const robotConnected = remoteParticipants.some((p) => p.identity === ROBOT_IDENTITY);

  const onMessage = useCallback((msg: { payload: Uint8Array }) => {
    setRobotState(decodeMessage<RobotState>(msg.payload));
  }, []);

  useDataChannel(TOPIC_ROBOT_STATE, onMessage);

  return (
    <div className="flex flex-col items-center gap-4">
      <ClawCanvas robotState={robotState} />
      <PositionDisplay x={robotState.x} y={robotState.y} />
      {!robotConnected && (
        <p className="text-sm text-muted-foreground">Waiting for robot...</p>
      )}
      <div className={!robotConnected ? "pointer-events-none opacity-50" : undefined}>
        <div className="flex flex-col items-center gap-4">
          <VirtualJoystick
            onMove={(x, y) => sendJoystick(x, y)}
            onEnd={() => sendJoystick(0, 0)}
          />
          <ClawControls onAction={sendClawAction} robotState={robotState} />
        </div>
      </div>
    </div>
  );
}
