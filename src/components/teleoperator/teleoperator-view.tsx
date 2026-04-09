"use client";

import { useDataChannel } from "@livekit/components-react";
import { TOPIC_JOYSTICK } from "@/consts";
import { encodeMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function TeleoperatorView() {
  const { send } = useDataChannel(TOPIC_JOYSTICK);

  function handleSendTest() {
    send(encodeMessage({ x: 0.5, y: -0.3 }), { reliable: true });
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button onClick={handleSendTest}>Send Test Command</Button>
    </div>
  );
}
