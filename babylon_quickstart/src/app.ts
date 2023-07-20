import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { AmmoJSPlugin } from "@babylonjs/core/Physics/v1/Plugins/ammoJSPlugin";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import { Mesh } from "@babylonjs/core/Meshes";
import { PointerDragBehavior } from "@babylonjs/core/Behaviors/Meshes/pointerDragBehavior";
import { StandardMaterial } from "@babylonjs/core/Materials";
import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { Inspector } from "@babylonjs/inspector";
import Ammo from "ammojs-typed";
import { scene, engine, applyImpulseToBall, camera } from "./scene";
import { makeSphere } from "./ball";
import { makeStump } from "./stump";
import { makePlatform } from "./platform";
import "@babylonjs/loaders";
import { makeGround } from "./ground";
import { TextBlock } from "@babylonjs/gui";
import { makeHomeUI, makeGameUI, makeGameOverPopUp } from "./ui";
import { Sound } from "@babylonjs/core";

async function main(): Promise<void> {
  const ammo = await Ammo();
  const physics: AmmoJSPlugin = new AmmoJSPlugin(true, ammo);
  scene.enablePhysics(new Vector3(0, -9.81, 0), physics);

  var scoreText: TextBlock;
  var timerText: TextBlock;
  var hitcount = 0;
  var highHit = 0;
  var collisionFlag = true;

  var timer = 0;
  var remainingSecs = 20;

  var gameFlag = false;

  const laneLength = 90;
  const ballSize = 0.8;

  const ground = makeGround();


  // var bat = await makeBat();

  var groundMat = new StandardMaterial("groundMat");
  groundMat.diffuseColor = Color3.Green();
  ground.material = groundMat;

  if (!localStorage.highHit) {
    localStorage.highHit = highHit;
  } else {
    highHit = localStorage.highHit;
  }

  makePlatform(laneLength, ballSize);
  var ui = makeHomeUI();

  ui.getControlByName("play").onPointerDownObservable.add(() => {
    
  var swipeMusic = new Sound("swipe", "./assets/BackgroundMusic.mp3", scene, () => {
    swipeMusic.play();
    swipeMusic.isPlaying = true;
    console.log("load complete", swipeMusic);

    swipeMusic.play();
    console.log("load complete", swipeMusic);

  }, {autoplay : true});
    initBallSwipe();
    ui.dispose();
    [scoreText, timerText] = makeGameUI();
    gameFlag = true;
  });

  // const _squaredWalls = await SceneLoader.ImportMeshAsync('', '/assets/', "fire-particles", scene);

  // console.log(_squaredWalls);

  var ball = makeSphere(ballSize);

  // // Create and Play the particle effect.
  // var particle = createParticle();
  // particle.emitter = ball;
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

    // pointerDragBehavior.onDragObservable.add((event) => {
    //   if (event.dragPlanePoint.x > -1 && event.dragPlanePoint.x < 1)
    //     ball.position.x = event.dragPlanePoint.x;
    // });

    // scene.onPointerUp = function(p, pick) {
    //   if(pick.hit) {
    //     ball.position = pick.pickedPoint;
    //   }
    // }

    pointerDragBehavior.onDragEndObservable.add((event) => {
      SwipeEnd = event.dragPlanePoint;

      var duration = (Date.now() - startTime) / 1000;
      console.log("Swipestart ", SwipeStart);
      console.log("Swipeend ", SwipeEnd);
      console.log("Duration ", duration);

      var direction = SwipeEnd.subtract(SwipeStart).normalize();

      console.log("Direction ", direction);

      if (direction.y > 0.5 && SwipeEnd.y > 1 && Math.abs(direction.x) < 0.5) {
        applyImpulseToBall(ball, calcPower(duration), direction);

        ball.removeBehavior(pointerDragBehavior);
        // Camera follow the ball

        // camera.targetHost = ball;
        // camera.alpha = Math.PI / 2;

        for (var i = 0; i < 3; ++i) {
          ball.physicsImpostor.registerOnPhysicsCollide(
            [stumpArray[i].physicsImpostor],
            () => {
              if (collisionFlag) {
                collisionFlag = false;
                ++hitcount;
                scoreText.text = `HITS : ${hitcount}`;
              }
              // camera.alpha = Math.PI / 2;
            }
          );
        }
      } else {
        return;
      }

      // Reset ball and stumps.
      setTimeout(() => {
        if (!gameFlag) {
          ball.dispose();

          for (let i = 0; i < stumpArray.length; ++i) {
            stumpArray[i].dispose();
          }

          return;
        }

        camera.restoreState();

        for (let i = 0; i < stumpArray.length; ++i) {
          stumpArray[i].dispose();
        }

        ball.physicsImpostor.dispose();
        ball.rotation = Vector3.Zero();
        ball.position = new Vector3(
          Math.random() * 2 - 1,
          1,
          -laneLength * 0.17
        );
        ball.addBehavior(pointerDragBehavior);

        collisionFlag = true;

        stump = makeStump();
        stumpMat = new StandardMaterial("cylinderMat", scene);
        stumpMat.diffuseTexture = new Texture(
          "assets/stump_texture.jpg",
          scene
        );
        stump.material = stumpMat;
        rackStumps();
        stump.dispose();
      }, 2500);
    });
  };

  // const initBatEvents = (): void => {
  //   var pointerDragBehavior = new PointerDragBehavior();
  //   bat.addBehavior(pointerDragBehavior);

  //   pointerDragBehavior.useObjectOrientationForDragging = false;
  //   pointerDragBehavior.updateDragPlane = false;
  //   pointerDragBehavior.moveAttached = false;

  //   pointerDragBehavior.onDragObservable.add((event) => {
  //     if (event.dragPlanePoint.x > -3 && event.dragPlanePoint.x < 3)
  //       bat.position.x = event.dragPlanePoint.x;
  //     if (event.dragPlanePoint.y > 3 && event.dragPlanePoint.y < 6) {
  //       bat.position.y = event.dragPlanePoint.y;
  //     }
  //   });
  // };

  // initBallSwipe();
  // initBatEvents();

  // Calculate power based on swiping duration.
  const calcPower = (duration: number): number => {
    var power = 1200 - duration * 1200;

    if (power < 0) power = 100;

    console.log("Power is ", power);

    return power;
  };

  ball.position = new Vector3(Math.random() * 2 - 1, 1, -laneLength * 0.17);

  var stump = makeStump();
  var stumpMat = new StandardMaterial("cylinderMat", scene);
  stumpMat.diffuseTexture = new Texture("assets/stump_texture.jpg", scene);
  stump.material = stumpMat;

  // var pinShape = makePinShape(smoothShape);

  var stumpPositions = [
    new Vector3(0, 0.5, 35),
    new Vector3(-0.5, 0.5, 35),
    new Vector3(0.5, 0.5, 35),
  ];

  const rackStumps = () => {
    for (var i = 0; i < 3; i++) {
      var stumpClone = stump.clone("cylinderClone" + i);
      stumpClone.position.x = stumpPositions[i].x;
      stumpClone.position.z = stumpPositions[i].z;
      stumpClone.position.y = 0.8;

      stumpArray[i] = stumpClone;
    }
  };

  // Arrange the stumps.
  rackStumps();

  stump.dispose();

  // run the main render loop
  engine.runRenderLoop(() => {
    scene.render();

    if (gameFlag) {
      timer += engine.getDeltaTime() / 1000;

      if (timer >= 1) {
        remainingSecs -= 1;
        timer = 0;

        timerText.text =
          remainingSecs > 9
            ? `00 : ${remainingSecs}`
            : `00 : 0${remainingSecs}`;

        if (!remainingSecs) {
          gameFlag = false;
          ui.dispose();
          ball.dispose();

          for (let i = 0; i < stumpArray.length; ++i) {
            stumpArray[i].dispose();
          }

          if (hitcount > highHit) {
            highHit = hitcount;
            localStorage.highHit = highHit;
          }

          ui = makeGameOverPopUp(hitcount, highHit);
          ui.getControlByName("restart").onPointerDownObservable.add(() => {
            window.location.reload();
          });
        }
      }
    }
  });

  // Inspector.Show(scene, {});
}

main();
