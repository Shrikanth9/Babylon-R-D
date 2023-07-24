import {
  Vector3,
  MeshBuilder,
  StandardMaterial,
  Texture,
} from "@babylonjs/core";
import { scene } from "./scene";

export const makeStump = () => {
  var stump = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 0.32, height: 3 },
    scene
  );
  stump.position = new Vector3(0, 0.8, 20);

  var stumpMat = new StandardMaterial("cylinderMat", scene);
  stumpMat.diffuseTexture = new Texture("assets/stump_texture.jpg", scene);
  stump.material = stumpMat;

  return stump;
};
