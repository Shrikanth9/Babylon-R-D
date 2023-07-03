import { CSG, MeshBuilder, PhysicsImpostor, StandardMaterial, Texture } from "@babylonjs/core";
import { scene } from "./scene";

export function makePlatform(laneLength : number, ballSize : number): void {

  const gutterSize = ballSize * 0.5;
  const laneWidth = 5.8;
  const laneTrim = 1;

  const laneBase = MeshBuilder.CreateBox(
    "base",
    {
      width: laneWidth + gutterSize * 2 + laneTrim * 0.2,
      height: 2,
      depth: laneLength,
    },
    scene
  );
  laneBase.position.y = -1.0;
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
  laneMat.diffuseTexture = new Texture("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSII8xpXG4x-l8MIV4prOiIaX7owRSXGoMWg7v6cwvv-ddA0ieuVZ_1jpEaIqX3MacAPf8", scene);
  lane.material = laneMat;

  // const wallA = MeshBuilder.CreateBox(
  //   "left",
  //   { width: 0.5, height: 10, depth: 10 },
  //   scene
  // );
  // wallA.position.set(
  //   laneWidth * 0.5 + laneTrim + 0.25,
  //   0,
  //   laneLength * 0.5 - 3
  // );
  // const wallB = wallA.createInstance("wallB");
  // wallB.position.x *= -1;

  laneBase.dispose();
  gutterA.dispose();
  gutterB.dispose();

  laneBase.physicsImpostor = new PhysicsImpostor(
    laneBase,
    PhysicsImpostor.PlaneImpostor,
    { mass: 0, restitution: 0.2, friction: 0.1 },
    scene
  );
}
