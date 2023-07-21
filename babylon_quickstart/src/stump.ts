import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { PhysicsImpostor } from "@babylonjs/core/Physics/v1/physicsImpostor";
import { scene } from "./scene";
import { StandardMaterial, Texture } from "@babylonjs/core";

export const makeStump = () => {
  var stump = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 0.32, height: 3 },
    scene
  );
  stump.position = new Vector3(0, 0.8, 20);

  var stumpMat = new StandardMaterial("cylinderMat", scene);
  stumpMat.diffuseTexture = new Texture(
    "assets/stump_texture.jpg",
    scene
  );
  stump.material = stumpMat;

  stump.physicsImpostor = new PhysicsImpostor(
    stump,
    PhysicsImpostor.CylinderImpostor,
    { mass: 6, restitution: 0.02, friction: 0.5 },
    scene
  );

  return stump;
};
