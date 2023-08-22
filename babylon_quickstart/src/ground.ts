// import { PhysicsAggregate, PhysicsShapeType, Vector3 } from "@babylonjs/core";
import { Color3, MeshBuilder, PhysicsAggregate, PhysicsShapeType, StandardMaterial, Texture } from "@babylonjs/core";
import { scene } from "./scene";

export const makeGround = () => {
  const ground = MeshBuilder.CreateGround(
    "ground",
    { width: 500, height: 500 },
    scene
  );

  console.log("This is ground ", ground);

  // Add Material to ground.
  var groundMat = new StandardMaterial("groundMat", scene);
  // groundMat.diffuseTexture = new Texture("assets/ground_texture.jpg");
  groundMat.diffuseColor = Color3.Green();
  ground.material = groundMat;

  // Set physics
  // ground.physicsImpostor = new PhysicsImpostor(
  //   ground,
  //   PhysicsImpostor.PlaneImpostor,
  //   { mass: 0, restitution: 0.2, friction: 0.5 },
  //   scene
  // );


  return ground;
};
