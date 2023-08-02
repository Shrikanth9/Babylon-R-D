// import { PhysicsAggregate, PhysicsShapeType, Vector3 } from "@babylonjs/core";
import { Color3, MeshBuilder, StandardMaterial } from "@babylonjs/core";
import { scene } from "./scene";

export const makeGround = () => {
  const ground = MeshBuilder.CreateGround(
    "ground",
    { width: 500, height: 500 },
    scene
  );

  console.log("This is ground ", ground);

  // Add Material to ground.
  var groundMat = new StandardMaterial("groundMat");
  groundMat.diffuseColor = Color3.Green();
  ground.material = groundMat;

  // Set physics
  // ground.physicsImpostor = new PhysicsImpostor(
  //   ground,
  //   PhysicsImpostor.PlaneImpostor,
  //   { mass: 0, restitution: 0.2, friction: 0.5 },
  //   scene
  // );

  // new PhysicsAggregate(ground, PhysicsShapeType.MESH, {
  //   mass: 0,
  //   restitution: 0.2,
  //   friction: 0.5,
  // });

  return ground;
};
