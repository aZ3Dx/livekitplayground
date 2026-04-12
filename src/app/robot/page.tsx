"use client";

import { useState, useEffect, useCallback } from "react";
import { LiveKitRoom } from "@livekit/components-react";
import { ConnectionStatus } from "@/components/shared/connection-status";
import { RobotView } from "@/components/robot/robot-view";
import { fetchToken } from "@/lib/livekit";
import { ROBOT_IDENTITY } from "@/consts";

export default function RobotPage() {
  const [token, setToken] = useState<string>();
  const [error, setError] = useState<string | null>(null);

  const loadToken = useCallback(() => {
    setError(null);
    setToken(undefined);
    fetchToken(ROBOT_IDENTITY)
      .then(setToken)
      .catch(() => setError("Failed to fetch token. Check your LiveKit credentials."));
  }, []);

  useEffect(() => {
    loadToken();
  }, [loadToken]);

  if (error) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-sm text-destructive">{error}</p>
        <button className="text-sm underline" onClick={loadToken}>Retry</button>
      </main>
    );
  }

  return (
    <LiveKitRoom
      serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
      token={token}
      connect={!!token}
      video={true}
      onError={(e) => setError(e.message)}
      onDisconnected={() => setError("Disconnected from room.")}
    >
      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Robot</h1>
        {error && (
          <div className="flex items-center gap-3 text-sm text-destructive">
            <span>{error}</span>
            <button className="underline" onClick={loadToken}>Reconnect</button>
          </div>
        )}
        <ConnectionStatus />
        <RobotView />
      </main>
    </LiveKitRoom>
  );
}
