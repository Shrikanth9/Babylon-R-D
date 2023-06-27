import { MeshBuilder, PhysicsImpostor, Vector3 } from "@babylonjs/core";
import { scene } from "./scene";

export const makePinShape = (smoothShape: Vector3[]) => {
  var pinShape = MeshBuilder.CreateLathe(
    "pinShape",
    { shape: smoothShape },
    scene
  );
  pinShape.scaling.scaleInPlace(0.3);
  pinShape.position = new Vector3(0, 0.3, 20);

  return pinShape;
};
