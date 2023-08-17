import { Vector3 } from "@babylonjs/core";

export const configData = {
  Levels: [
    // First level.
    {
      GRAVITY: new Vector3(0, -20, 0),
      MUSIC_LOAD_DELAY: 1000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 90,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      GROUND_2_POSITION: new Vector3(0, -3, 75),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 35),
        new Vector3(-0.5, 0.5, 35),
        new Vector3(0.5, 0.5, 35),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 35),
        new Vector3(-0.25, 1.75, 35),
      ],

      //Rotations
      GROUND_X_ROTATE: -90,

      //Physics
      GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
      STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
      BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
      BALL_PHYSICS: { mass: 11, restitution: 1 },
      PLATFORM_PHYSICS: { mass: 0, restitution: 1, friction: 30 },

      REMAINING_SECS: 30,

      // Thresholds
      DISTANCE_THRESHOLD: 0.2,
      DURATION_THRESHOLD: 0.6,

      // Power
      MIN_POWER: 1000,
      MAX_POWER: 2500,
      POWER_ADDITIVE: 1000,
      POWER_MULTIPLE: 50,
      FORCE_DIRECTION_MULTIPLES: new Vector3(8, 7000, 2.5),

      BOUNCINESS_MULTIPLE: 0.3 / 2500,

      BALL_GRAVITY_REDUCER: 400,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },
    // Second level
    {
      GRAVITY: new Vector3(0, -40, 0),
      MUSIC_LOAD_DELAY: 1000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 90,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      GROUND_2_POSITION: new Vector3(0, -2, 75),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 35),
        new Vector3(-0.5, 0.5, 35),
        new Vector3(0.5, 0.5, 35),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 35),
        new Vector3(-0.25, 1.75, 35),
      ],

      //Rotations
      GROUND_X_ROTATE: -90,

      //Physics
      GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
      STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
      BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
      BALL_PHYSICS: { mass: 11, restitution: 1.2 },
      PLATFORM_PHYSICS: { mass: 0, restitution: 1, friction: 30 },

      REMAINING_SECS: 30,

      // Thresholds
      DISTANCE_THRESHOLD: 0,
      DURATION_THRESHOLD: 2,

      // Power
      MIN_POWER: 500,
      MAX_POWER: 4700,
      POWER_ADDITIVE: 1500,
      POWER_MULTIPLE: 60,
      FORCE_DIRECTION_MULTIPLES: new Vector3(3.5, 3, 2),

      BOUNCINESS_MULTIPLE: 0.3 / 2500,

      BALL_GRAVITY_REDUCER: 400,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },

    // Third level
    {
      GRAVITY: new Vector3(0, -40, 0),
      MUSIC_LOAD_DELAY: 1000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 90,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      GROUND_2_POSITION: new Vector3(0, -1.5, 75),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 35),
        new Vector3(-0.5, 0.5, 35),
        new Vector3(0.5, 0.5, 35),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 35),
        new Vector3(-0.25, 1.75, 35),
      ],

      //Rotations
      GROUND_X_ROTATE: -90,

      //Physics
      GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
      STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
      BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
      BALL_PHYSICS: { mass: 11, restitution: 1.1 },
      PLATFORM_PHYSICS: { mass: 0, restitution: 1, friction: 30 },

      REMAINING_SECS: 30,

      // Thresholds
      DISTANCE_THRESHOLD: 0.2,
      DURATION_THRESHOLD: 0.6,

      // Power
      MIN_POWER: 1000,
      MAX_POWER: 4700,
      POWER_ADDITIVE: 2500,
      POWER_MULTIPLE: 100,
      FORCE_DIRECTION_MULTIPLES: new Vector3(3.5, 1.5, 1),

      BOUNCINESS_MULTIPLE: 0.3 / 2500,

      BALL_GRAVITY_REDUCER: 400,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },

    // Fourth level
    {
      GRAVITY: new Vector3(0, -40, 0),
      MUSIC_LOAD_DELAY: 1000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 90,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      GROUND_2_POSITION: new Vector3(0, -1.5, 75),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 35),
        new Vector3(-0.5, 0.5, 35),
        new Vector3(0.5, 0.5, 35),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 35),
        new Vector3(-0.25, 1.75, 35),
      ],

      //Rotations
      GROUND_X_ROTATE: -90,

      //Physics
      GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
      STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
      BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
      BALL_PHYSICS: { mass: 11, restitution: 1.4 },
      PLATFORM_PHYSICS: { mass: 0, restitution: 1, friction: 30 },

      REMAINING_SECS: 30,

      // Thresholds
      DISTANCE_THRESHOLD: 0.2,
      DURATION_THRESHOLD: 0.6,

      // Power
      MIN_POWER: 500,
      MAX_POWER: 4700,
      POWER_ADDITIVE: 3000,
      POWER_MULTIPLE: 100,
      FORCE_DIRECTION_MULTIPLES: new Vector3(3.5, 1.5, 1),

      BOUNCINESS_MULTIPLE: 0.3 / 2500,

      BALL_GRAVITY_REDUCER: 400,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },

    // fifth level.
    {
      GRAVITY: new Vector3(0, -40, 0),
      MUSIC_LOAD_DELAY: 1000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 90,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      GROUND_2_POSITION: new Vector3(0, -1.5, 75),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 35),
        new Vector3(-0.5, 0.5, 35),
        new Vector3(0.5, 0.5, 35),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 35),
        new Vector3(-0.25, 1.75, 35),
      ],

      //Rotations
      GROUND_X_ROTATE: -90,

      //Physics
      GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
      STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
      BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
      BALL_PHYSICS: { mass: 11, restitution: 1.4 },
      PLATFORM_PHYSICS: { mass: 0, restitution: 1, friction: 30 },

      REMAINING_SECS: 30,

      // Thresholds
      DISTANCE_THRESHOLD: 0.3,
      DURATION_THRESHOLD: 0.6,

      // Power
      MIN_POWER: 500,
      MAX_POWER: 4700,
      POWER_ADDITIVE: 3000,
      POWER_MULTIPLE: 100,
      FORCE_DIRECTION_MULTIPLES: new Vector3(3.5, 1.5, 1),

      BOUNCINESS_MULTIPLE: 0.3 / 2500,

      BALL_GRAVITY_REDUCER: 400,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },
  ],
};
