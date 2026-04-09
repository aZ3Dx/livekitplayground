"use client";

import { useState, useEffect } from "react";
import { LiveKitRoom } from "@livekit/components-react";
import { ConnectionStatus } from "@/components/shared/connection-status";
import { fetchToken } from "@/lib/livekit";
import { TELEOPERATOR_IDENTITY } from "@/consts";
import { VideoDisplay } from "@/components/shared/video-display";
import { TeleoperatorView } from "@/components/teleoperator/teleoperator-view";

export default function TeleoperatorPage() {
  const [token, setToken] = useState<string>();

  useEffect(() => {
    fetchToken(TELEOPERATOR_IDENTITY).then(setToken);
  }, []);

  return (
    <LiveKitRoom
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      token={token}
      connect={!!token}
    >
      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Teleoperator</h1>
        <ConnectionStatus />
        <VideoDisplay />
        <TeleoperatorView />
      </main>
    </LiveKitRoom>
  );
}
