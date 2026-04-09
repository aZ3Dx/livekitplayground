export interface JoystickCommand {
  x: number;
  y: number;
}

export type ClawAction = "lower" | "grab" | "release";

export type ClawState = "idle" | "lowered" | "grabbing" | "holding";

export interface RobotState {
  x: number;
  y: number;
  clawState: ClawState;
}
