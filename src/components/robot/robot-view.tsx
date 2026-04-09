"use client";

import { useCallback, useState } from "react";
import { useDataChannel } from "@livekit/components-react";
import { TOPIC_JOYSTICK } from "@/consts";
import { decodeMessage } from "@/lib/utils";
import type { JoystickCommand } from "@/types";

export function RobotView() {
  const [lastCommand, setLastCommand] = useState<JoystickCommand | null>(null);

  const onMessage = useCallback(
    (msg: { payload: Uint8Array }) => {
      const command = decodeMessage<JoystickCommand>(msg.payload);
      setLastCommand(command);
    },
    []
  );

  useDataChannel(TOPIC_JOYSTICK, onMessage);

  return (
    <div className="flex flex-col items-center gap-2">
      <h2 className="text-lg font-semibold">Last Joystick Command</h2>
      {lastCommand ? (
        <p className="font-mono text-sm">
          X: {lastCommand.x.toFixed(2)}, Y: {lastCommand.y.toFixed(2)}
        </p>
      ) : (
        <p className="text-muted-foreground text-sm">
          No commands received yet
        </p>
      )}
    </div>
  );
}
