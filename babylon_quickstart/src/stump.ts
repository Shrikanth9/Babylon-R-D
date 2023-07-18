import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { PhysicsImpostor } from "@babylonjs/core/Physics/v1/physicsImpostor";
import { scene } from "./scene";

export const makeStump = () => {
  var stump = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 0.32, height: 3 },
    scene
  );
  stump.position = new Vector3(0, 0.8, 20);

  stump.physicsImpostor = new PhysicsImpostor(
    stump,
    PhysicsImpostor.CylinderImpostor,
    { mass: 2, restitution: 0.02, friction: 0.5 },
    scene
  );

  return stump;
};
