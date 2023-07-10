import {
  AmmoJSPlugin,
  Color3,
  Mesh,
  PointerDragBehavior,
  StandardMaterial,
  Texture,
  Vector3,
} from "@babylonjs/core";
import { Inspector } from "@babylonjs/inspector";
import Ammo from "ammojs-typed";
import { scene, engine, applyImpulse as applyImpulseToBall, applyImpulse } from "./scene";
import { makeSphere } from "./ball";
import { makeStump } from "./stump";
import { makePlatform } from "./platform";
import "@babylonjs/loaders";
import { makeGround } from "./ground";
import { makeBat } from "./bat";

async function main(): Promise<void> {
  const ammo = await Ammo();
  const physics: AmmoJSPlugin = new AmmoJSPlugin(true, ammo);
  scene.enablePhysics(new Vector3(0, -9.81, 0), physics);

  const laneLength = 90;
  const ballSize = 1;

  const ground = makeGround();

  var bat = await makeBat();

  var groundMat = new StandardMaterial("groundMat");
  groundMat.diffuseColor = Color3.Green();
  ground.material = groundMat;

  makePlatform(laneLength, ballSize);

  // const _squaredWalls = await SceneLoader.ImportMeshAsync('', '/assets/', "fire-particles", scene);

  // console.log(_squaredWalls);

  var ball = makeSphere(ballSize);

  // Adding ball texture.
  var ballMat = new StandardMaterial("ballTexture", scene);
  ballMat.diffuseTexture = new Texture("assets/ball_texture.png");
  ball.material = ballMat;

  // // Create and Play the particle effect.
  // var particle = createParticle();
  // particle.emitter = ball.getAbsolutePosition();
  // particle.start();

  var stumpArray: Mesh[] = [];

  // Ball swiping events.
  const initBallSwipe = (): void => {
    var pointerDragBehavior = new PointerDragBehavior();
    ball.addBehavior(pointerDragBehavior);

    pointerDragBehavior.useObjectOrientationForDragging = false;
    pointerDragBehavior.updateDragPlane = false;
    pointerDragBehavior.moveAttached = false;

    var SwipeStart: Vector3;
    var SwipeEnd: Vector3;

    var startTime: number;

    pointerDragBehavior.onDragStartObservable.add((event) => {
      SwipeStart = event.dragPlanePoint;
      startTime = Date.now();
    });

    pointerDragBehavior.onDragEndObservable.add((event) => {
      ball.removeBehavior(pointerDragBehavior);

      SwipeEnd = event.dragPlanePoint;

      var duration = (Date.now() - startTime) / 1000;
      console.log("Swipestart ", SwipeStart);
      console.log("Swipeend ", SwipeEnd);
      console.log("Duration ", duration);

      var direction = SwipeEnd.subtract(SwipeStart).normalize();

      console.log("Direction ", direction);

      if (direction.y > 0.5 && SwipeEnd.y > 4.5 && duration < 1) {
        applyImpulseToBall(ball, calcPower(duration), direction);
      } else {
        applyImpulseToBall(ball, 0, direction);
      }

      // Reset ball and stumps.
      setTimeout(() => {
        for (let i = 0; i < stumpArray.length; ++i) {
          stumpArray[i].dispose();
        }

        ball.physicsImpostor.dispose();
        ball.rotation = Vector3.Zero();
        ball.position = new Vector3(0, 5, -laneLength * 0.1);
        ball.addBehavior(pointerDragBehavior);

        stump = makeStump();
        stumpMat = new StandardMaterial("cylinderMat", scene);
        stumpMat.diffuseTexture = new Texture(
          "assets/stump_texture.jpg",
          scene
        );
        stump.material = stumpMat;
        rackStumps();
        stump.dispose();
      }, 5000);
    });
  };

  const initBatEvents = (): void => {

    var pointerDragBehavior = new PointerDragBehavior();
    bat.addBehavior(pointerDragBehavior);

    pointerDragBehavior.useObjectOrientationForDragging = false;
    pointerDragBehavior.updateDragPlane = false;
    pointerDragBehavior.moveAttached = false;

    var SwipeStart: Vector3;
    var SwipeEnd: Vector3;

    var startTime: number;

    pointerDragBehavior.onDragStartObservable.add((event) => {
      startTime = Date.now();
    });
    
    pointerDragBehavior.onDragObservable.add((event) => {
      bat.position = event.dragPlanePoint;
    })

    pointerDragBehavior.onDragEndObservable.add((event) => {
      bat.removeBehavior(pointerDragBehavior);

      SwipeEnd = event.dragPlanePoint;

      var duration = (Date.now() - startTime) / 1000;
      console.log("Swipestart ", SwipeStart);
      console.log("Swipeend ", SwipeEnd);
      console.log("Duration ", duration);

      var direction = SwipeEnd.subtract(SwipeStart).normalize();

      console.log("Direction ", direction);
    
    })
}

  initBallSwipe();
  initBatEvents();

  // Calculate power based on swiping duration.
  const calcPower = (duration: number): number => {
    var power = Math.abs(600 - duration * 600);

    console.log("Power is ", power);

    return power;
  };

  ball.position.y = 5;
  ball.position.z = -laneLength * 0.1;

  var stump = makeStump();
  var stumpMat = new StandardMaterial("cylinderMat", scene);
  stumpMat.diffuseTexture = new Texture("assets/stump_texture.jpg", scene);
  stump.material = stumpMat;

  // var pinShape = makePinShape(smoothShape);

  var stumpPositions = [
    new Vector3(0, 0.3, 35),
    new Vector3(-0.5, 0.3, 35),
    new Vector3(0.5, 0.3, 35),
  ];

  const rackStumps = () => {
    for (var i = 0; i < 3; i++) {
      var stumpClone = stump.clone("cylinderClone" + i);
      stumpClone.position.x = stumpPositions[i].x;
      stumpClone.position.z = stumpPositions[i].z;
      stumpClone.position.y = 0.8;

      stumpArray.push(stumpClone);
    }
  };

  // Arrange the stumps.
  rackStumps();

  stump.dispose();

  // run the main render loop
  engine.runRenderLoop(() => scene.render());

  Inspector.Show(scene, {});
}

main();
