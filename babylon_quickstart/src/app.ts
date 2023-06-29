import { AmmoJSPlugin, Curve3, Vector3 } from "@babylonjs/core";
import Ammo from "ammojs-typed";
import {
  scene,
  engine,
  createArrow,
  createPowerMeter,
  applyImpulse,
} from "./scene";
import { makeSphere } from "./sphere";
import { makeCylinder } from "./cylinder";
import { makePinShape } from "./pinshape";
import { makePlatform } from "./platform";
import { createButton } from "./button";
import { createText } from "./text";
import { AdvancedDynamicTexture } from "@babylonjs/gui";
import { text } from "body-parser";

async function main(): Promise<void> {
  const ammo = await Ammo();
  const physics: AmmoJSPlugin = new AmmoJSPlugin(true, ammo);
  scene.enablePhysics(new Vector3(0, -9.81, 0), physics);

  const laneLength = 90;
  const ballSize = 2.2;

  const platform = makePlatform(laneLength, ballSize);
  const advancedTextures = [
    AdvancedDynamicTexture.CreateFullscreenUI("myUI", true, scene),
  ];

  var ball = makeSphere(ballSize);

  var button = createButton();
  advancedTextures[0].addControl(button);

  // var text1 = createText("1. Click on the BOWL button to throw the ball")
  // advancedTextures[0].addControl(text1)

  // var text2 = createText("2. Red bar is for rotation and white bar is for setting power");
  // advancedTextures[0].addControl(text2);

  ball.position.y = 2;
  ball.position.z = -laneLength * 0.25;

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
  var pinShape = makePinShape(smoothShape);

  var pinPositions = [
    new Vector3(0, 0.3, 35),
    new Vector3(-0.5, 0.3, 37),
    new Vector3(0.5, 0.3, 37),
    new Vector3(-1, 0.3, 39),
    new Vector3(0, 0.3, 39),
    new Vector3(1, 0.3, 39),
    new Vector3(-1.5, 0.3, 41),
    new Vector3(-0.5, 0.3, 41),
    new Vector3(0.5, 0.3, 41),
    new Vector3(1.5, 0.3, 41),
  ];

  const rackPins = () => {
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

    return [pinClone, cylinderClone];
  };
  var pins = rackPins();

  pinShape.dispose();
  cylinder.dispose();

  var frameRate = 30;

  var arrow = createArrow(scene);
  scene.beginAnimation(arrow, 0, 2 * frameRate, true);

  var powerMeter = createPowerMeter(scene);
  scene.beginAnimation(powerMeter, 0, 2 * frameRate, true);

  button.onPointerUpObservable.add(function () {
    button.isEnabled = false;
    button.alpha = 0;

    let random = Math.random();

    console.log(random);
    ball.position.x = 0.3 + 8 * arrow.rotation.y;
    applyImpulse(ball, 300 * powerMeter.scaling.z);

    scene.stopAllAnimations();

    setTimeout(() => {

      button.isEnabled = true;
      button.alpha = 1;

      scene.beginAnimation(arrow, 0, 2 * frameRate, true);
      scene.beginAnimation(powerMeter, 0, 2 * frameRate, true);

      ball.physicsImpostor.dispose();

      ball.position.x = 0;
      ball.position.y = 2;
      ball.position.z = -laneLength * 0.25;

    }, 7000);
  });

  // run the main render loop
  engine.runRenderLoop(() => scene.render());
}

main();
