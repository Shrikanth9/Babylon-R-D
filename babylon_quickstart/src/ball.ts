import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials";
import { scene } from "./scene";
import { Sound } from "@babylonjs/core/Audio/sound";

export const makeSphere = (ballSize: number) => {
  var ball = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: ballSize, segments: 32 },
    scene
  );

  // Adding ball texture.
  var ballMat = new StandardMaterial("ballTexture", scene);
  ballMat.diffuseTexture = new Texture("assets/ball_texture.jpg");
  ball.material = ballMat;

  // sphere.physicsImpostor = new PhysicsImpostor(sphere, PhysicsImpostor.SphereImpostor, {mass : 10, restitution : 0.5}, scene);
  return ball;
};
