"use client";

import { useCallback, useEffect, useState } from "react";
import { useConnectionState, useDataChannel } from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import { TOPIC_CLAW_ACTION, TOPIC_JOYSTICK, TOPIC_ROBOT_STATE } from "@/consts";
import { decodeMessage, encodeMessage } from "@/lib/utils";
import type { ClawAction, Item, JoystickCommand, RobotState } from "@/types";

const SPEED = 0.01;
const DETECTION_RADIUS = 0.1;
const BOUNDARY_THRESHOLD = 0.01;

const INITIAL_ITEMS: Item[] = [
  { id: "a", x: 0.25, y: 0.3 },
  { id: "b", x: 0.7, y: 0.35 },
  { id: "c", x: 0.45, y: 0.72 },
];

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function deriveFields(
  x: number,
  y: number,
  items: Item[]
): Pick<RobotState, "atBoundary" | "itemDetected"> {
  const atBoundary =
    x <= BOUNDARY_THRESHOLD ||
    x >= 1 - BOUNDARY_THRESHOLD ||
    y <= BOUNDARY_THRESHOLD ||
    y >= 1 - BOUNDARY_THRESHOLD;
  const itemDetected = items.some(
    (item) => Math.hypot(item.x - x, item.y - y) <= DETECTION_RADIUS
  );
  return { atBoundary, itemDetected };
}

export function useRobotState() {
  const [robotState, setRobotState] = useState<RobotState>({
    x: 0.5,
    y: 0.5,
    clawState: "idle",
    atBoundary: false,
    itemDetected: false,
    lastGrabResult: null,
    items: INITIAL_ITEMS,
  });

  const onMessage = useCallback((msg: { payload: Uint8Array }) => {
    const command = decodeMessage<JoystickCommand>(msg.payload);
    setRobotState((prev) => {
      const x = clamp(prev.x + SPEED * command.x);
      const y = clamp(prev.y - SPEED * command.y);
      return { ...prev, x, y, ...deriveFields(x, y, prev.items) };
    });
  }, []);

  useDataChannel(TOPIC_JOYSTICK, onMessage);

  const onClawAction = useCallback((msg: { payload: Uint8Array }) => {
    const { action } = decodeMessage<{ action: ClawAction }>(msg.payload);
    setRobotState((prev) => {
      switch (action) {
        case "lower":
          if (prev.clawState !== "idle") return prev;
          return { ...prev, clawState: "lowered" };
        case "grab":
          if (prev.clawState !== "lowered") return prev;
          return { ...prev, clawState: "grabbing" };
        case "release":
          if (prev.clawState !== "lowered" && prev.clawState !== "holding") return prev;
          return { ...prev, clawState: "idle", lastGrabResult: null };
        default:
          return prev;
      }
    });
  }, []);

  useDataChannel(TOPIC_CLAW_ACTION, onClawAction);

  useEffect(() => {
    if (robotState.clawState !== "grabbing") return;
    const timer = setTimeout(() => {
      setRobotState((prev) => {
        if (prev.clawState !== "grabbing") return prev;
        const grabbed = prev.items.find(
          (item) => Math.hypot(item.x - prev.x, item.y - prev.y) <= DETECTION_RADIUS
        );
        if (grabbed) {
          return {
            ...prev,
            clawState: "holding",
            lastGrabResult: "success",
            items: prev.items.filter((i) => i.id !== grabbed.id),
            itemDetected: false,
          };
        }
        return { ...prev, clawState: "holding", lastGrabResult: "miss" };
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [robotState.clawState]);

  const { send: broadcastState } = useDataChannel(TOPIC_ROBOT_STATE);
  const connectionState = useConnectionState();

  useEffect(() => {
    if (connectionState !== ConnectionState.Connected) return;
    broadcastState(encodeMessage(robotState), { reliable: false });
  }, [robotState, broadcastState, connectionState]);

  return { robotState };
}
