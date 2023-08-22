import { Vector3 } from "@babylonjs/core";

export const configData = {
  Levels: [
    // First level.
    {
      GRAVITY: new Vector3(0, -20, 0),
      MUSIC_LOAD_DELAY: 1000,

      SPIN: 100,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 90,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      PITCH_POSITION: new Vector3(0, -1.5, 0),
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
      POWER_ADDITIVE: 1500,
      POWER_MULTIPLE: 70,
      FORCE_DIRECTION_MULTIPLES: new Vector3(8, 7000, 2.5),

      BOUNCINESS_MULTIPLE: 0.3,

      BALL_GRAVITY_DIVIDER: 400,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },

     // Third level
     {
      GRAVITY: new Vector3(0, -15, 0),
      MUSIC_LOAD_DELAY: 1000,

      SPIN : 4000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 100,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      PITCH_POSITION: new Vector3(0, -1.5, 5),
      GROUND_2_POSITION: new Vector3(0, -1.5, 85),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 45),
        new Vector3(-0.5, 0.5, 45),
        new Vector3(0.5, 0.5, 45),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 45),
        new Vector3(-0.25, 1.75, 45),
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
      MAX_POWER: 4000,
      POWER_ADDITIVE: 3000,
      POWER_MULTIPLE: 100,
      FORCE_DIRECTION_MULTIPLES: new Vector3(3.5, 7000, 1.5),

      BOUNCINESS_MULTIPLE: 0.1,

      BALL_GRAVITY_DIVIDER: 600,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },

    // Fourth level
    {
      GRAVITY: new Vector3(0, -25, 0),
      MUSIC_LOAD_DELAY: 1000,

      SPIN: 6000,

      //Size
      STUMP_SIZE: { diameter: 0.32, height: 3 },
      BALL_SIZE: 0.6,
      LANE_LENGTH: 120,
      LANE_LENGTH_MULTIPLE: 0.17,

      //Positions
      GROUND_1_POSITION: new Vector3(0, -1.5, 3),
      PITCH_POSITION: new Vector3(0, -1.5, 30),
      GROUND_2_POSITION: new Vector3(0, -1.5, 150),
      STUMP_POSITIONS: [
        new Vector3(0, 0.5, 60),
        new Vector3(-0.5, 0.5, 60),
        new Vector3(0.5, 0.5, 60),
      ],
      BAILS_POSITIONS: [
        new Vector3(0.25, 1.75, 60),
        new Vector3(-0.25, 1.75, 60),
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
      MIN_POWER: 500,
      MAX_POWER: 4000,
      POWER_ADDITIVE: 2500,
      POWER_MULTIPLE: 100,
      FORCE_DIRECTION_MULTIPLES: new Vector3(3.5, 7000, 1.5),

      BOUNCINESS_MULTIPLE: 0.05,

      BALL_GRAVITY_DIVIDER: 700,

      // Reset timer
      RESET_TIMER_DEFAULT: 5000,
      RESET_TIMER_ON_STUMP_COLLISION: 300,
      RESET_TIMER_ON_GROUND_COLLISION: 10,
    },

      // Second level
      {
        GRAVITY: new Vector3(0, -25, 0),
        MUSIC_LOAD_DELAY: 1000,
  
        SPIN : 7000,
  
        //Size
        STUMP_SIZE: { diameter: 0.32, height: 3 },
        BALL_SIZE: 0.6,
        LANE_LENGTH: 95,
        LANE_LENGTH_MULTIPLE: 0.17,
  
        //Positions
        GROUND_1_POSITION: new Vector3(0, -1.5, 3),
        PITCH_POSITION: new Vector3(0, -1.5, 2.5),
        GROUND_2_POSITION: new Vector3(0, -2, 80),
        STUMP_POSITIONS: [
          new Vector3(0, 0.5, 40),
          new Vector3(-0.5, 0.5, 40),
          new Vector3(0.5, 0.5, 40),
        ],
        BAILS_POSITIONS: [
          new Vector3(0.25, 1.75, 40),
          new Vector3(-0.25, 1.75, 40),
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
        MIN_POWER: 1000,
        MAX_POWER: 3000,
        POWER_ADDITIVE: 1500,
        POWER_MULTIPLE: 60,
        FORCE_DIRECTION_MULTIPLES: new Vector3(8, 7000, 2.5),
  
        BOUNCINESS_MULTIPLE: 0.3,
  
        BALL_GRAVITY_DIVIDER: 400,
  
        // Reset timer
        RESET_TIMER_DEFAULT: 5000,
        RESET_TIMER_ON_STUMP_COLLISION: 300,
        RESET_TIMER_ON_GROUND_COLLISION: 10,
      },

   
  ],
};
