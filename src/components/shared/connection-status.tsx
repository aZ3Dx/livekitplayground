"use client";

import { useConnectionState } from "@livekit/components-react";
import { useRemoteParticipants } from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import { cn } from "@/lib/utils";

const stateConfig: Record<
  ConnectionState,
  { color: string; label: string }
> = {
  [ConnectionState.Connected]: { color: "bg-green-500", label: "Connected" },
  [ConnectionState.Connecting]: { color: "bg-yellow-500", label: "Connecting" },
  [ConnectionState.Reconnecting]: { color: "bg-yellow-500", label: "Reconnecting" },
  [ConnectionState.SignalReconnecting]: { color: "bg-yellow-500", label: "Reconnecting" },
  [ConnectionState.Disconnected]: { color: "bg-red-500", label: "Disconnected" },
};

export function ConnectionStatus() {
  const connectionState = useConnectionState();
  const remoteParticipants = useRemoteParticipants();
  const { color, label } = stateConfig[connectionState];

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-card px-4 py-2 text-sm">
      <span className={cn("size-2.5 rounded-full", color)} />
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground">
        {remoteParticipants.length} remote{" "}
        {remoteParticipants.length === 1 ? "participant" : "participants"}
      </span>
    </div>
  );
}
