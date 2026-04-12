"use client";

import { useConnectionState } from "@livekit/components-react";
import { useRemoteParticipants } from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import { cn } from "@/lib/utils";

const stateConfig: Record<
  ConnectionState,
  { color: string; label: string; pulse: boolean }
> = {
  [ConnectionState.Connected]: { color: "bg-green-500", label: "Connected", pulse: false },
  [ConnectionState.Connecting]: { color: "bg-yellow-500", label: "Connecting", pulse: true },
  [ConnectionState.Reconnecting]: { color: "bg-yellow-500", label: "Reconnecting", pulse: true },
  [ConnectionState.SignalReconnecting]: { color: "bg-yellow-500", label: "Reconnecting", pulse: true },
  [ConnectionState.Disconnected]: { color: "bg-red-500", label: "Disconnected", pulse: false },
};

export function ConnectionStatus() {
  const connectionState = useConnectionState();
  const remoteParticipants = useRemoteParticipants();
  const { color, label, pulse } = stateConfig[connectionState];

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-card px-4 py-2 text-sm">
      <span className={cn("size-2.5 rounded-full", color, pulse && "animate-pulse")} />
      <span className="font-medium">{label}</span>
      {remoteParticipants.length > 0 ? (
        <span className="text-muted-foreground">
          {remoteParticipants.map((p) => p.identity).join(", ")}
        </span>
      ) : (
        <span className="text-muted-foreground">no remote participants</span>
      )}
    </div>
  );
}
