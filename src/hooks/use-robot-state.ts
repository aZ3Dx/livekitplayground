"use client";

import { useCallback, useState } from "react";
import { useDataChannel } from "@livekit/components-react";
import { TOPIC_JOYSTICK } from "@/consts";
import { decodeMessage } from "@/lib/utils";
import type { JoystickCommand, RobotState } from "@/types";

const SPEED = 0.01;

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function useRobotState() {
  const [robotState, setRobotState] = useState<RobotState>({
    x: 0.5,
    y: 0.5,
    clawState: "idle",
  });

  const onMessage = useCallback((msg: { payload: Uint8Array }) => {
    const command = decodeMessage<JoystickCommand>(msg.payload);
    setRobotState((prev) => ({
      ...prev,
      x: clamp(prev.x + SPEED * command.x),
      y: clamp(prev.y + SPEED * command.y),
    }));
  }, []);

  useDataChannel(TOPIC_JOYSTICK, onMessage);

  return { robotState };
}
