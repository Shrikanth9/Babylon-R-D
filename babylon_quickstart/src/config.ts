import { Vector3 } from "@babylonjs/core";

export const configData = {
  "Levels" : [{

  GRAVITY: new Vector3(0, -40, 0),
  MUSIC_LOAD_DELAY: 1000,
  
  //Size
  STUMP_SIZE: { diameter: 0.32, height: 3 },
  BALL_SIZE: 0.6,
  LANE_LENGTH: 90,
  
  //Positions
  GROUND_1_POSITION: new Vector3(0, -1.5, 3),
  GROUND_2_POSITION: new Vector3(0, -1.5, 75),
  STUMP_POSITIONS: [
    new Vector3(0, 0.5, 35),
    new Vector3(-0.5, 0.5, 35),
    new Vector3(0.5, 0.5, 35),
  ],
  BAILS_POSITIONS: [new Vector3(0.25, 1.75, 35), new Vector3(-0.25, 1.75, 35)],

  //Rotations
  GROUND_X_ROTATE: -90,

  //Physics 
  GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
  STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
  BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
  BALL_PHYSICS: { mass: 11, restitution: 1.4 },

  REMAINING_SECS: 30,

  // Thresholds
  DISTANCE_THRESHOLD: 0.2,
  DURATION_THRESHOLD: 0.6,

  // Power
  MIN_POWER: 500,
  MAX_POWER: 4700,

  // Reset timer
  RESET_TIMER_DEFAULT: 5000,
  RESET_TIMER_ON_STUMP_COLLISION: 300,
  RESET_TIMER_ON_GROUND_COLLISION: 10,
}, 

{

  GRAVITY: new Vector3(0, -40, 0),
  MUSIC_LOAD_DELAY: 1000,
  
  //Size
  STUMP_SIZE: { diameter: 0.32, height: 3 },
  BALL_SIZE: 0.6,
  LANE_LENGTH: 90,
  
  //Positions
  GROUND_1_POSITION: new Vector3(0, -1.5, 3),
  GROUND_2_POSITION: new Vector3(0, -1.5, 75),
  STUMP_POSITIONS: [
    new Vector3(0, 0.5, 35),
    new Vector3(-0.5, 0.5, 35),
    new Vector3(0.5, 0.5, 35),
  ],
  BAILS_POSITIONS: [new Vector3(0.25, 1.75, 35), new Vector3(-0.25, 1.75, 35)],

  //Rotations
  GROUND_X_ROTATE: -90,

  //Physics 
  GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
  STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
  BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
  BALL_PHYSICS: { mass: 11, restitution: 1.4 },

  REMAINING_SECS: 30,

  // Thresholds
  DISTANCE_THRESHOLD: 0.2,
  DURATION_THRESHOLD: 0.6,

  // Power
  MIN_POWER: 500,
  MAX_POWER: 4700,

  // Reset timer
  RESET_TIMER_DEFAULT: 5000,
  RESET_TIMER_ON_STUMP_COLLISION: 300,
  RESET_TIMER_ON_GROUND_COLLISION: 10,
},

{

  GRAVITY: new Vector3(0, -40, 0),
  MUSIC_LOAD_DELAY: 1000,
  
  //Size
  STUMP_SIZE: { diameter: 0.32, height: 3 },
  BALL_SIZE: 0.6,
  LANE_LENGTH: 90,
  
  //Positions
  GROUND_1_POSITION: new Vector3(0, -1.5, 3),
  GROUND_2_POSITION: new Vector3(0, -1.5, 75),
  STUMP_POSITIONS: [
    new Vector3(0, 0.5, 35),
    new Vector3(-0.5, 0.5, 35),
    new Vector3(0.5, 0.5, 35),
  ],
  BAILS_POSITIONS: [new Vector3(0.25, 1.75, 35), new Vector3(-0.25, 1.75, 35)],

  //Rotations
  GROUND_X_ROTATE: -90,

  //Physics 
  GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
  STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
  BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
  BALL_PHYSICS: { mass: 11, restitution: 1.4 },

  REMAINING_SECS: 30,

  // Thresholds
  DISTANCE_THRESHOLD: 0.2,
  DURATION_THRESHOLD: 0.6,

  // Power
  MIN_POWER: 500,
  MAX_POWER: 4700,

  // Reset timer
  RESET_TIMER_DEFAULT: 5000,
  RESET_TIMER_ON_STUMP_COLLISION: 300,
  RESET_TIMER_ON_GROUND_COLLISION: 10,
},


{

  GRAVITY: new Vector3(0, -40, 0),
  MUSIC_LOAD_DELAY: 1000,
  
  //Size
  STUMP_SIZE: { diameter: 0.32, height: 3 },
  BALL_SIZE: 0.6,
  LANE_LENGTH: 90,
  
  //Positions
  GROUND_1_POSITION: new Vector3(0, -1.5, 3),
  GROUND_2_POSITION: new Vector3(0, -1.5, 75),
  STUMP_POSITIONS: [
    new Vector3(0, 0.5, 35),
    new Vector3(-0.5, 0.5, 35),
    new Vector3(0.5, 0.5, 35),
  ],
  BAILS_POSITIONS: [new Vector3(0.25, 1.75, 35), new Vector3(-0.25, 1.75, 35)],

  //Rotations
  GROUND_X_ROTATE: -90,

  //Physics 
  GROUND_PHYSICS: { mass: 0, restitution: 0.2, friction: 0.5 },
  STUMP_PHYSICS: { mass: 50, restitution: 0.0, friction: 0.5 },
  BAILS_PHYSICS: { mass: 5, restitution: 0.02, friction: 0.5 },
  BALL_PHYSICS: { mass: 11, restitution: 1.4 },

  REMAINING_SECS: 30,

  // Thresholds
  DISTANCE_THRESHOLD: 0.2,
  DURATION_THRESHOLD: 0.6,

  // Power
  MIN_POWER: 500,
  MAX_POWER: 4700,

  // Reset timer
  RESET_TIMER_DEFAULT: 5000,
  RESET_TIMER_ON_STUMP_COLLISION: 300,
  RESET_TIMER_ON_GROUND_COLLISION: 10,
}]
};
