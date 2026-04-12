"use client";

import { useState, useEffect, useCallback } from "react";
import { LiveKitRoom } from "@livekit/components-react";
import { ConnectionStatus } from "@/components/shared/connection-status";
import { fetchToken } from "@/lib/livekit";
import { TELEOPERATOR_IDENTITY } from "@/consts";
import { VideoDisplay } from "@/components/shared/video-display";
import { TeleoperatorView } from "@/components/teleoperator/teleoperator-view";

export default function TeleoperatorPage() {
  const [token, setToken] = useState<string>();
  const [error, setError] = useState<string | null>(null);

  const loadToken = useCallback(() => {
    setError(null);
    setToken(undefined);
    fetchToken(TELEOPERATOR_IDENTITY)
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
      onError={(e) => setError(e.message)}
      onDisconnected={() => setError("Disconnected from room.")}
    >
      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Teleoperator</h1>
        {error && (
          <div className="flex items-center gap-3 text-sm text-destructive">
            <span>{error}</span>
            <button className="underline" onClick={loadToken}>Reconnect</button>
          </div>
        )}
        <ConnectionStatus />
        <VideoDisplay />
        <TeleoperatorView />
      </main>
    </LiveKitRoom>
  );
}
