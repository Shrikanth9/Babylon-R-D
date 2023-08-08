import {
  Vector3,
  MeshBuilder,
  StandardMaterial,
  Texture,
} from "@babylonjs/core";
import { scene } from "./scene";
import { configData } from "./config";

export const makeStump = () => {
  var stump = MeshBuilder.CreateCylinder(
    "cylinder",
    configData.Levels[0].STUMP_SIZE,
    scene
  );
  stump.position = new Vector3(0, 0.8, 20);

  var stumpMat = new StandardMaterial("cylinderMat", scene);
  stumpMat.diffuseTexture = new Texture("assets/stump_texture.jpg", scene);
  stump.material = stumpMat;

  return stump;
};
