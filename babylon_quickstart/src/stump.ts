import { MeshBuilder, PhysicsImpostor, Vector3 } from "@babylonjs/core";
import { scene } from "./scene";

export const makeStump = () => {
  var stump = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 0.32, height: 3 },
    scene
  );
  stump.position = new Vector3(0, 0.8, 20);
  // cylinder.visibility = 0;
  stump.physicsImpostor = new PhysicsImpostor(
    stump,
    PhysicsImpostor.CylinderImpostor,
    { mass: 100, restitution: 0.02, friction : 0.5 },
    scene
  );

  return stump;
};
