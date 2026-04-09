"use client";

import { useState, useEffect } from "react";
import { LiveKitRoom } from "@livekit/components-react";
import { ConnectionStatus } from "@/components/shared/connection-status";
import { RobotView } from "@/components/robot/robot-view";
import { fetchToken } from "@/lib/livekit";
import { ROBOT_IDENTITY } from "@/consts";

export default function RobotPage() {
  const [token, setToken] = useState<string>();

  useEffect(() => {
    fetchToken(ROBOT_IDENTITY).then(setToken);
  }, []);

  return (
    <LiveKitRoom
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      token={token}
      connect={!!token}
      video={true}
    >
      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Robot</h1>
        <ConnectionStatus />
        <RobotView />
      </main>
    </LiveKitRoom>
  );
}
