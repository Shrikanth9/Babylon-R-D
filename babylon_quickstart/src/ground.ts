import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { PhysicsImpostor } from "@babylonjs/core/Physics/v1/physicsImpostor";
import { MeshBuilder } from "@babylonjs/core";
import { scene } from "./scene";

export const makeGround = () => {
  const ground = MeshBuilder.CreateGround(
    "ground",
    { width: 500, height: 500 },
    scene
  );
  ground.position.z = 3;
  ground.position.y = -3;

  console.log("This is ground ", ground);

  ground.physicsImpostor = new PhysicsImpostor(
    ground,
    PhysicsImpostor.PlaneImpostor,
    { mass: 0, restitution: 0.02, friction: 0.5 },
    scene
  );

  ground.position = new Vector3(0, -1.5, 3);

  return ground;
};
