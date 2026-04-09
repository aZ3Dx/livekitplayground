import { ROOM_NAME } from "@/consts";

export async function fetchToken(participantName: string, room: string = ROOM_NAME): Promise<string> {
  const params = new URLSearchParams({ participantName, room });
  const response = await fetch(`/api/token?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch token: ${response.status}`);
  }

  const { token } = await response.json();
  return token;
}
