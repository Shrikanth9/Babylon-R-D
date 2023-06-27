import {
  AmmoJSPlugin,
  Curve3,
  MeshBuilder,
  PhysicsImpostor,
  Vector3,
} from "@babylonjs/core";
import Ammo from "ammojs-typed";
import { scene, engine, createArrow, createPowerMeter } from "./scene";
import { makeGround } from "./ground";
import { makeSphere } from "./sphere";
import { makeCylinder } from "./cylinder";
import { makePinShape } from "./pinshape";

async function main(): Promise<void> {
  const ammo = await Ammo();
  const physics: AmmoJSPlugin = new AmmoJSPlugin(true, ammo);
  scene.enablePhysics(new Vector3(0, -9.81, 0), physics);

  const ground = makeGround(6, 60);
  var sphere = makeSphere();

  sphere.position.y = 1;
  sphere.position.z = -25;
  const impulseDirection = new Vector3(0, 0, 1);

  sphere.physicsImpostor = new PhysicsImpostor(
    sphere,
    PhysicsImpostor.SphereImpostor,
    { mass: 10, restitution: 0.1 },
    scene
  );

  sphere.physicsImpostor.applyImpulse(
    impulseDirection.scale(300),
    sphere.getAbsolutePosition()
  );
  sphere.position.x += 0.5 + 2 * Math.random();

  var qbPoint1 = Curve3.CreateQuadraticBezier(
    new Vector3(0.5, 0, 0),
    new Vector3(1.5, 2, 0),
    new Vector3(0.5, 4, 0),
    10
  );

  var cbPoint1 = Curve3.CreateCubicBezier(
    new Vector3(0.5, 4.3, 0),
    new Vector3(1.8, 6.5, 0),
    new Vector3(-1.8, 6.5, 0),
    new Vector3(-0.5, 4.3, 0),
    20
  );

  var qbPoint2 = Curve3.CreateQuadraticBezier(
    new Vector3(-0.5, 4, 0),
    new Vector3(-1.5, 2, 0),
    new Vector3(-0.5, 0, 0),
    10
  );

  var smoothShape = [
    new Vector3(0, 0, 0),
    new Vector3(0.5, 0, 0),
    ...qbPoint1.getPoints(),
    new Vector3(0.5, 4.3, 0),
    ...cbPoint1.getPoints().splice(1),
    new Vector3(-0.5, 4, 0),
    ...qbPoint2.getPoints(),
    new Vector3(0, 0, 0),
  ];

  var cylinder = makeCylinder();
  var pinShape = makePinShape(smoothShape)

  var pinPositions = [
    new Vector3(0, 0.3, 20),
    new Vector3(-0.5, 0.3, 22),
    new Vector3(0.5, 0.3, 22),
    new Vector3(-1, 0.3, 24),
    new Vector3(0, 0.3, 24),
    new Vector3(1, 0.3, 24),
    new Vector3(-1.5, 0.3, 26),
    new Vector3(-0.5, 0.3, 26),
    new Vector3(0.5, 0.3, 26),
    new Vector3(1.5, 0.3, 26),
  ];

  for (var i = 0; i < pinPositions.length; i++) {
    var pinClone = pinShape.clone("pinClone" + i);
    pinClone.position = pinPositions[i];
    // pinClone.visibility = 0;

    var cylinderClone = cylinder.clone("cylinderClone" + i);
    cylinderClone.position.x = pinPositions[i].x;
    cylinderClone.position.z = pinPositions[i].z;
    cylinderClone.position.y = 0.8;

    pinClone.setParent(cylinderClone);
  }

  pinShape.dispose();
  cylinder.dispose();

  var frameRate = 30;

    var arrow = createArrow(scene);
    scene.beginAnimation(arrow,0,2*frameRate,true);

    var powerMeter = createPowerMeter(scene);
    scene.beginAnimation(powerMeter,0,2*frameRate,true);

  // run the main render loop
  engine.runRenderLoop(() => scene.render());
}

main();
