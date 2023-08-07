import { Vector3 } from "@babylonjs/core";

export const configData = {
  GROUND_1_POSITION: new Vector3(0, -1.5, 3),
  GROUND_2_POSITION: new Vector3(0, -1.5, 60),
  GROUND_X_ROTATE: -90,
  GRAVITY: new Vector3(0, -35, 0),
  LANE_LENGTH: 90,
  BALL_SIZE: 0.6,
  GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
  MUSIC_LOAD_DELAY: 1000,
  STUMP_POSITIONS: [
    new Vector3(0, 0.5, 35),
    new Vector3(-0.5, 0.5, 35),
    new Vector3(0.5, 0.5, 35),
  ],

  BAILS_POSITIONS: [new Vector3(0.25, 1.75, 35), new Vector3(-0.25, 1.75, 35)],

  REMAINING_SECS: 30,

  DISTANCE_THRESHOLD: 0.2,

  DURATION_THRESHOLD: 0.6,

  MIN_POWER: 2000,
  MAX_POWER: 4000,

  RESET_TIMER_DEFAULT: 5000,
  RESET_TIMER_ON_STUMP_COLLISION: 500,
  RESET_TIMER_ON_GROUND_COLLISION: 10,
};
