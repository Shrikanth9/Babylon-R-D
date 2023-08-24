import {
  Vector3,
  MeshBuilder,
  StandardMaterial,
  Texture,
} from "@babylonjs/core";
import { scene } from "./scene";

export const makeBails = () => {
  var bails = MeshBuilder.CreateCylinder(
    "cylinder",
    { diameter: 0.1, height: 0.2 },
    scene
  );
  bails.position = new Vector3(0, 0.8, 20);
  bails.scaling.y = 1.5;

  bails.rotation.z = Math.PI / 2;

  var bailMat = new StandardMaterial("cylinderMat", scene);
  bailMat.diffuseTexture = new Texture("assets/stump_texture.jpg", scene);
  bails.material = bailMat;

  return bails;
};
