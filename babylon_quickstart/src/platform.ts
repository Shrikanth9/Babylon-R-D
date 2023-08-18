import {
  CSG,
  StandardMaterial,
  MeshBuilder,
  Texture,
  PhysicsAggregate,
  PhysicsShapeType,
} from "@babylonjs/core";

import { scene } from "./scene";
import { configData } from "./config";

export function makePlatform(laneLength: number, ballSize: number, curLevel : number): PhysicsAggregate {
  const gutterSize = ballSize * 0.5;
  const laneWidth = 5.8;
  const laneTrim = 1;

  const laneBase = MeshBuilder.CreateBox(
    "base",
    {
      width: laneWidth + gutterSize * 2 + laneTrim * 0.2,
      height: 0.008,
      depth: laneLength,
    },
    scene
  );
  laneBase.position = configData.Levels[curLevel].PITCH_POSITION
  const gutterA = MeshBuilder.CreateCylinder("gutterA", {
    height: laneLength + 2,
    diameter: gutterSize,
    tessellation: 6,
  });
  gutterA.rotation.x = Math.PI * 0.5;
  gutterA.position.x = laneWidth * 0.5 + gutterSize * 0.5;
  gutterA.position.y = gutterSize * 0.1;
  gutterA.rotation.x += 0.002;

  const gutterB = gutterA.clone("gutterB");
  gutterB.position.x *= -1;

  const laneBaseCSG = CSG.FromMesh(laneBase);
  const gutterACSG = CSG.FromMesh(gutterA);
  const gutterBCSG = CSG.FromMesh(gutterB);

  const stepA = laneBaseCSG.subtract(gutterACSG);
  const stepB = stepA.subtract(gutterBCSG);
  const lane = stepB.toMesh("lane", null, scene);

  var laneMat = new StandardMaterial("laneMat", scene);
  laneMat.diffuseTexture = new Texture("assets/platform_texture.jpg", scene);
  lane.material = laneMat;

  laneBase.dispose();
  gutterA.dispose();
  gutterB.dispose();

  // laneBase.physicsImpostor = new PhysicsImpostor(
  //   laneBase,
  //   PhysicsImpostor.PlaneImpostor,
  //   { mass: 0, restitution: 0.2, friction: 10 },
  //   scene
  // );

  const laneAggregate = new PhysicsAggregate(
    laneBase,
    PhysicsShapeType.BOX,
    configData.Levels[0].PLATFORM_PHYSICS,
    scene
  );

  return laneAggregate
}
