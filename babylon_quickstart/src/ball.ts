import { Texture, MeshBuilder, StandardMaterial } from "@babylonjs/core";
import { scene } from "./scene";

export const makeSphere = (ballSize: number) => {
  var ball = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: ballSize, segments: 32 },
    scene
  );

  // Adding ball texture.
  var ballMat = new StandardMaterial("ballTexture", scene);
  ballMat.diffuseTexture = new Texture("assets/stump_texture.jpg");
  ball.material = ballMat;

  // sphere.physicsImpostor = new PhysicsImpostor(sphere, PhysicsImpostor.SphereImpostor, {mass : 10, restitution : 0.5}, scene);
  return ball;
};
