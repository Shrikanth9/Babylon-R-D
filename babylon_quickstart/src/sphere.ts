import { MeshBuilder, PhysicsImpostor } from "@babylonjs/core";
import { scene } from "./scene";

export const makeSphere = (ballSize : number) => {
  var sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: ballSize, segments: 32 },
    scene
  );

  // sphere.physicsImpostor = new PhysicsImpostor(sphere, PhysicsImpostor.SphereImpostor, {mass : 10, restitution : 0.5}, scene);
  return sphere;
};
