import { MeshBuilder, PhysicsImpostor, Vector3 } from "@babylonjs/core";
import { scene } from "./scene";

export const makeCylinder = () => {
  var cylinder = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 0.32, height: 1.75 },
    scene
  );
  cylinder.position = new Vector3(0, 0.8, 20);
  cylinder.visibility = 0;
  cylinder.physicsImpostor = new PhysicsImpostor(
    cylinder,
    PhysicsImpostor.CylinderImpostor,
    { mass: 1.0, restitution: 0.02, friction : 0.5 },
    scene
  );

  return cylinder;
};
