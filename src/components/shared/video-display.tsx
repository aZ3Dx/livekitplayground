"use client";

import { useTracks, VideoTrack } from "@livekit/components-react";
import { Track } from "livekit-client";

export function VideoDisplay() {
  const tracks = useTracks([Track.Source.Camera]);
  const remoteTracks = tracks.filter(
    (trackRef) => !trackRef.participant.isLocal
  );

  if (remoteTracks.length === 0) {
    return (
      <div className="flex h-64 w-96 items-center justify-center rounded-lg border border-dashed">
        <p className="text-muted-foreground">Waiting for remote video...</p>
      </div>
    );
  }

  return (
    <VideoTrack
      trackRef={remoteTracks[0]}
      className="h-64 w-96 rounded-lg object-cover"
    />
  );
}
