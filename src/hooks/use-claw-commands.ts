"use client";

import { useDataChannel } from "@livekit/components-react";
import { TOPIC_JOYSTICK, TOPIC_CLAW_ACTION } from "@/consts";
import { encodeMessage } from "@/lib/utils";
import type { ClawAction } from "@/types";

export function useClawCommands() {
  const { send: sendJoystickRaw } = useDataChannel(TOPIC_JOYSTICK);
  const { send: sendClawActionRaw } = useDataChannel(TOPIC_CLAW_ACTION);

  function sendJoystick(x: number, y: number) {
    sendJoystickRaw(encodeMessage({ x, y }), { reliable: false });
  }

  function sendClawAction(action: ClawAction) {
    sendClawActionRaw(encodeMessage({ action }), { reliable: true });
  }

  return { sendJoystick, sendClawAction };
}
