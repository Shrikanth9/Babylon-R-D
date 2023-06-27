import { MeshBuilder } from "@babylonjs/core";
import { scene } from "./scene";

export const makeSphere = () => {
  var sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: 1.75, segments: 32 },
    scene
  );
  return sphere;
};
