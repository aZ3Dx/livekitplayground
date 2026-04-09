"use client";

import { useClawCommands } from "@/hooks/use-claw-commands";
import { VirtualJoystick } from "./virtual-joystick";

export function TeleoperatorView() {
  const { sendJoystick } = useClawCommands();

  return (
    <div className="flex flex-col items-center gap-4">
      <VirtualJoystick
        onMove={(x, y) => sendJoystick(x, y)}
        onEnd={() => sendJoystick(0, 0)}
      />
    </div>
  );
}
