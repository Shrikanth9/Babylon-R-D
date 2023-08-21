import {
  Vector3,
  Mesh,
  PointerDragBehavior,
  Sound,
  HavokPlugin,
  PhysicsAggregate,
  PhysicsShapeType,
  AssetsManager,
} from "@babylonjs/core";
import { scene, engine, applyForceToBall, camera, canvas } from "./scene";
import { makeSphere } from "./ball";
import { makeStump } from "./stump";
import { makePlatform } from "./platform";
import "@babylonjs/loaders";
import { makeGround } from "./ground";
import { TextBlock } from "@babylonjs/gui";
import { makeHomeUI, makeGameUI, makeGameOverPopUp, levelScreen } from "./ui";
import { makeBails } from "./bails";
import HavokPhysics from "@babylonjs/havok";
import { Button, Image, Control } from "@babylonjs/gui";
import { configData } from "./config";

async function main(): Promise<void> {
  // const ammo = await Ammo();
  // const physics: AmmoJSPlugin = new AmmoJSPlugin(true, ammo);
  // scene.enablePhysics(new Vector3(0, -30, 0), new AmmoJSPlugin(true, ammo));

  var curLevel = 0;

  var sphereAgg: PhysicsAggregate;
  var laneAggregate: PhysicsAggregate;

  const assetsManager = new AssetsManager(scene);

  const resetTimer = configData.Levels[0].RESET_TIMER_DEFAULT;
  const distanceThreshold = configData.Levels[0].DISTANCE_THRESHOLD;
  const durationThreshold = configData.Levels[0].DURATION_THRESHOLD;

  const HK = await HavokPhysics();
  const physics: HavokPlugin = new HavokPlugin(true, HK);
  scene.enablePhysics(configData.Levels[0].GRAVITY, physics);

  var scoreText: TextBlock;
  var timerText: TextBlock;
  var hitcount = 0;
  var collisionFlag = true;
  var swipeMusic: Sound;
  var hitMusic: Sound;

  var renderFlag = false;

  var timer = 0;
  var remainingSecs = configData.Levels[0].REMAINING_SECS;

  var gameFlag = false;

  const laneLength = configData.Levels[0].LANE_LENGTH;
  const ballSize = configData.Levels[0].BALL_SIZE;

  var highHit = 0;

  // Fetch or add highscore.
  localStorage.highHit
    ? (highHit = localStorage.highHit)
    : (localStorage.highHit = highHit);

  // Create a ground.
  var ground1: Mesh = makeGround();

  ground1.position = configData.Levels[0].GROUND_1_POSITION;

  var ground2: Mesh = makeGround();

  ground2.position = configData.Levels[0].GROUND_2_POSITION;

  ground2.rotation.x = configData.Levels[0].GROUND_X_ROTATE;

  ground2.visibility = 0;

  new PhysicsAggregate(
    ground1,
    PhysicsShapeType.MESH,
    configData.Levels[0].GROUND_PHYSICS
  );

  var groundAggregate = new PhysicsAggregate(
    ground2,
    PhysicsShapeType.MESH,
    configData.Levels[0].GROUND_PHYSICS
  );

  var image1 = new Image("logo", "assets/logo.png");
  var playBtn = Button.CreateImageOnlyButton("play", "assets/play.png");

  var levelBtnArr: Button[] = [];

  playBtn.color = "transparent";

  //Create HomeUI.
  var ui = makeHomeUI(image1, playBtn);

  //Preloading restart btn and popUp
  var restartBtn = Button.CreateImageOnlyButton(
    "restart",
    "assets/restart_btn.png"
  );

  var backBtn = Button.CreateImageOnlyButton(
    "back_btnn",
    "assets/back_btn.png"
  );
  backBtn.color = "transparent";
  backBtn.verticalAlignment = Control.VERTICAL_ALIGNMENT_TOP;
  backBtn.width = `${canvas.width / 8}px`;
  backBtn.height = `${canvas.width / 8}px`;
  backBtn.top = "1%";

  backBtn.onPointerClickObservable.add(() => {
    if (ui.name === "GameOver") {
      //Preloading restart btn and popUp
      restartBtn = Button.CreateImageOnlyButton(
        "restart",
        "assets/restart_btn.png"
      );
      PopUp = new Image("popUp", "assets/game_popup.png");
    }

    backBtn.isEnabled = false;

    gameFlag = false;
    ui.dispose();
    ball.dispose();

    for (let i = 0; i < stumpArray.length; ++i) {
      stumpArray[i].dispose();
    }

    for (let i = 0; i < bailArray.length; ++i) {
      bailArray[i].dispose();
    }

    for (let i = 1; i <= 2; ++i) {
      var level = Button.CreateImageOnlyButton(
        `level ${i}`,
        `assets/difficult_${i}.png`
      );

      level.height = `${canvas.width / 5}px`;
      level.width = `${canvas.width / 5}px`;
      level.color = "transparent";
      // level.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_LEFT;
      level.left = `${-10 + (i - 1) * 25}%`;

      levelBtnArr[i - 1] = level;
    }

    //clear all timeouts
    var id = window.setTimeout(function () {}, 0);
    while (id--) {
      window.clearTimeout(id); // will do nothing if no timeout with id is present
    }

    ui = levelScreen(levelBtnArr);

    for (let i = 1; i <= 2; ++i) {
      levelBtnArr[i - 1].onPointerClickObservable.add(() => {
        ui.dispose();
        [scoreText, timerText] = makeGameUI(backBtn);
        curLevel = i - 1;
        console.log("Config Data ", configData.Levels[curLevel]);

        // Start the gamePlay.
        initGame();
      });
    }
  });

  for (let i = 1; i <= 2; ++i) {
    var level = Button.CreateImageOnlyButton(
      `level ${i}`,
      `assets/difficult_${i}.png`
    );

    level.height = `${canvas.width / 5}px`;
    level.width = `${canvas.width / 5}px`;
    level.color = "transparent";
    // level.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_LEFT;
    level.left = `${-10 + (i - 1) * 25}%`;

    levelBtnArr[i - 1] = level;
  }

  restartBtn.color = "transparent";
  var PopUp = new Image("popUp", "assets/game_popup.png");

  // Play button event.
  ui.getControlByName("play").onPointerClickObservable.add(() => {
    // Load sound effects.
    setTimeout(() => {
      swipeMusic = new Sound("swipe", "./assets/swipe.mp3", scene);
      hitMusic = new Sound("hit", "./assets/hit.mp3", scene);
    }, configData.Levels[0].MUSIC_LOAD_DELAY);

    // Create GamePlay UI.
    ui.dispose();
    ui = levelScreen(levelBtnArr);
    for (let i = 1; i <= 2; ++i) {
      ui.getControlByName(`level ${i}`).onPointerClickObservable.add(() => {
        ui.dispose();
        [scoreText, timerText] = makeGameUI(backBtn);
        curLevel = i - 1;

        console.log("ConfigData ", configData.Levels[curLevel]);

        // Start the gamePlay.
        initGame();
      });
    }
  });

  var ball: Mesh;
  var stump: Mesh;
  var bail: Mesh;
  var stumpArray: Mesh[] = [];
  var bailArray: Mesh[] = [];

  var stumpAggregate: PhysicsAggregate[] = [];
  var bailAggregate: PhysicsAggregate[] = [];

  var stumpPositions: Vector3[] = [];

  var bailsPositions: Vector3[] = [];

  const rackStumps = () => {
    for (var i = 0; i < 3; i++) {
      var stumpClone = stump.clone("cylinderClone" + i);
      stumpClone.position.x = stumpPositions[i].x;
      stumpClone.position.z = stumpPositions[i].z;
      stumpClone.position.y = 0;

      // stumpClone.physicsImpostor = new PhysicsImpostor(
      //   stumpClone,
      //   PhysicsImpostor.BoxImpostor,
      //   { mass: 30, restitution: 0.0, friction: 0.5 },
      //   scene
      // );
      stumpAggregate[i] = new PhysicsAggregate(
        stumpClone,
        PhysicsShapeType.CYLINDER,
        configData.Levels[curLevel].STUMP_PHYSICS,
        scene
      );

      // stumpClone.physicsImpostor.soft = true

      // stumpClone.physicsImpostor.positionIterations = 4;

      stumpArray[i] = stumpClone;
    }
  };

  const rackBails = () => {
    for (var i = 0; i < 2; i++) {
      var bailClone = bail.clone("bailClone" + i);
      bailClone.position.x = bailsPositions[i].x;
      bailClone.position.z = bailsPositions[i].z;
      bailClone.position.y = 1.5;

      // bailClone.physicsImpostor = new PhysicsImpostor(
      //   bailClone,
      //   PhysicsImpostor.BoxImpostor,
      //   { mass: 5, restitution: 0.02, friction: 0.5},
      //   scene
      // );

      bailAggregate[i] = new PhysicsAggregate(
        bailClone,
        PhysicsShapeType.CYLINDER,
        configData.Levels[curLevel].BAILS_PHYSICS,
        scene
      );

      // bailClone.physicsImpostor.positionIterations = 4;

      bailArray[i] = bailClone;
    }
  };

  const initGame = async () => {
    ball = makeSphere(ballSize);

    // Create Pitch
    laneAggregate = makePlatform(laneLength, ballSize, curLevel);

    stumpPositions = configData.Levels[curLevel].STUMP_POSITIONS;
    bailsPositions = configData.Levels[curLevel].BAILS_POSITIONS;

    ball.position = new Vector3(
      Math.random() * 0.6 - 0.3,
      0.3,
      -configData.Levels[0].LANE_LENGTH * 0.17
    );

    // ball.rotation.z = Math.PI / 2;

    initBallSwipe();
    remainingSecs = configData.Levels[curLevel].REMAINING_SECS;
    stump = makeStump();
    bail = makeBails();
    rackStumps();
    stump.dispose();
    rackBails();
    bail.dispose();
    hitcount = 0;
    timerText.text =
      remainingSecs > 9 ? `00 : ${remainingSecs}` : `00 : 0${remainingSecs}`;
    scoreText.text = "HITS : 0";
    scene.onReadyObservable.addOnce(() => {
      scene.onAfterRenderObservable.addOnce(() => {
        gameFlag = true;
        renderFlag = true;
      });
    });
    if (renderFlag) {
      gameFlag = true;
    }
  };

  // Ball swiping events.
  const initBallSwipe = (): void => {
    console.group("Ball swipe");
    console.log("Ball init activated  ");

    var pointerDragBehavior = new PointerDragBehavior();
    ball.addBehavior(pointerDragBehavior);

    pointerDragBehavior.useObjectOrientationForDragging = false;
    pointerDragBehavior.updateDragPlane = false;
    pointerDragBehavior.moveAttached = false;

    var SwipeStart: Vector3;
    var SwipeEnd: Vector3;

    var startTime: number;

    pointerDragBehavior.onDragStartObservable.add((event) => {
      console.log("Swipestart event triggered");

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
      var distance = Vector3.Distance(SwipeStart, SwipeEnd);

      console.log("Distance ", distance);

      console.log("Direction ", direction);

      if (
        // (direction.y > 0.5 && SwipeEnd.y > 1 && Math.abs(direction.x) < 0.5) ||
        distance > distanceThreshold &&
        duration < durationThreshold &&
        SwipeEnd.z > SwipeStart.z
      ) {
        let power = calcPower(duration, distance);

        var angle: Vector3;
        angle = new Vector3(direction.x, direction.y * 2, camera.minZ * 14);

        var ballGravity = Math.ceil(
          power / configData.Levels[curLevel].BALL_GRAVITY_DIVIDER
        );

        console.log("%c BallGravity : ", "color : green;", ballGravity);

        var sphereAggregate = applyForceToBall(
          ball,
          power,
          angle,
          SwipeStart,
          SwipeEnd,
          curLevel,
          ballGravity,
          distance,
          duration
        );
        if (power > configData.Levels[curLevel].MIN_POWER) {
          if (swipeMusic) if (swipeMusic.isReady()) swipeMusic.play();
        }

        ball.removeBehavior(pointerDragBehavior);
        // Camera follow the ball

        // camera.targetHost = ball;
        // camera.alpha = Math.PI / 2;
        sphereAggregate.body.setCollisionCallbackEnabled(true);
        var laneObserver = laneAggregate.body.getCollisionObservable();
        var groundObserver = groundAggregate.body.getCollisionObservable();

        console.groupEnd();

        console.group("Collisions");

        laneObserver.addOnce(() => {
          console.log("Collided with pitch");
        });

        for (var i = 0; i < 3; ++i) {
          var stumpobserver = stumpAggregate[i].body.getCollisionObservable();

          if (i < 2) {
            var bailObserver = bailAggregate[i].body.getCollisionObservable();

            bailObserver.addOnce((collisionEvent) => {
              console.log(collisionEvent);

              //clear all timeouts
              var id = window.setTimeout(function () {}, 0);
              while (id--) {
                window.clearTimeout(id); // will do nothing if no timeout with id is present
              }

              // Reset ball and stumps.
              setTimeout(() => {
                resetBallStumps(sphereAggregate, pointerDragBehavior);
              }, configData.Levels[0].RESET_TIMER_ON_STUMP_COLLISION);

              if (collisionFlag) {
                if (hitMusic)
                  if (hitMusic.isReady()) {
                    hitMusic.play();
                  }
                collisionFlag = false;
                ++hitcount;
                scoreText.text = `HITS : ${hitcount}`;
              }
            });
          }

          stumpobserver.addOnce((collisionEvent) => {
            console.log(collisionEvent);

            //clear all timeouts
            var id = window.setTimeout(function () {}, 0);
            while (id--) {
              window.clearTimeout(id); // will do nothing if no timeout with id is present
            }

            // Reset ball and stumps.
            setTimeout(() => {
              resetBallStumps(sphereAggregate, pointerDragBehavior);
            }, configData.Levels[0].RESET_TIMER_ON_STUMP_COLLISION);

            if (collisionFlag) {
              if (hitMusic)
                if (hitMusic.isReady()) {
                  hitMusic.play();
                }
              collisionFlag = false;
              ++hitcount;
              scoreText.text = `HITS : ${hitcount}`;
            }
            // camera.alpha = Math.PI / 2;
          });
        }

        groundObserver.addOnce((collisionEvent) => {
          //clear all timeouts
          var id = window.setTimeout(function () {}, 0);
          while (id--) {
            window.clearTimeout(id); // will do nothing if no timeout with id is present
          }

          // Reset ball and stumps.
          setTimeout(() => {
            resetBallStumps(sphereAggregate, pointerDragBehavior);
          }, configData.Levels[0].RESET_TIMER_ON_GROUND_COLLISION);
        });
        // }
      } else {
        return;
      }

      console.groupEnd();

      // // Reset ball and stumps.
      // setTimeout(() => {
      //   resetBallStumps(sphereAggregate, pointerDragBehavior);
      // }, resetTimer);
    });
  };

  const resetBallStumps = (
    sphereAggregate: PhysicsAggregate,
    pointerDragBehavior: PointerDragBehavior
  ) => {
    if (!remainingSecs || !sphereAggregate) {
      return;
    }

    // camera.restoreState();

    for (let i = 0; i < stumpArray.length; ++i) {
      stumpArray[i].dispose();
    }

    for (let i = 0; i < bailArray.length; ++i) {
      bailArray[i].dispose();
    }

    // ball.physicsImpostor.dispose();
    sphereAggregate.dispose();
    ball.rotation = Vector3.Zero();
    ball.position = new Vector3(
      Math.random() * 0.6 - 0.3,
      0.3,
      -configData.Levels[0].LANE_LENGTH *
        configData.Levels[0].LANE_LENGTH_MULTIPLE
    );

    // ball.rotation.z = Math.PI / 2;

    ball.addBehavior(pointerDragBehavior);

    collisionFlag = true;

    stump = makeStump();
    bail = makeBails();
    rackStumps();
    rackBails();
    stump.dispose();
    bail.dispose();
  };

  // Calculate power based on swiping duration.
  const calcPower = (duration: number, distance: number): number => {
    // var power = (distance / duration) * 500;

    var swipeSpeed = distance / (duration + 0.0001);

    swipeSpeed = Math.ceil(swipeSpeed / 5) * 5;

    // var power =
    //   configData.Levels[curLevel].MAX_POWER -
    //   duration * configData.Levels[curLevel].MAX_POWER;
    var power =
      configData.Levels[curLevel].POWER_ADDITIVE +
      swipeSpeed * configData.Levels[curLevel].POWER_MULTIPLE;

    // if(distance < 1) {
    //   power = configData.Levels[curLevel].POWER_ADDITIVE + (distance / duration) * 5
    // }

    // if(distance < 2) {
    //   power = configData.Levels[curLevel].POWER_ADDITIVE + (distance / duration) * 15
    // }

    // if(distance < 3) {
    //   power = configData.Levels[curLevel].POWER_ADDITIVE + (distance / duration) * 30
    // }

    // if(power > 5000)
    //   power = 5000;

    console.log("%c SwipeSpeed : ", "color : red;", swipeSpeed);

    // if(distance < 1) {
    //   power = configData.Levels[curLevel].POWER_ADDITIVE + (distance / duration) * 5
    // }

    // if(distance < 2) {
    //   power = configData.Levels[curLevel].POWER_ADDITIVE + (distance / duration) * 15
    // }

    // if(distance < 3) {
    //   power = configData.Levels[curLevel].POWER_ADDITIVE + (distance / duration) * 30
    // }

    if (power < configData.Levels[curLevel].MIN_POWER)
      power = configData.Levels[curLevel].MIN_POWER;

    if (power > configData.Levels[curLevel].MAX_POWER)
      power = configData.Levels[curLevel].MAX_POWER;

    // power = 500;

    // power = 500;

    console.log("Power is ", power);

    return power;
  };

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

          for (let i = 0; i < bailArray.length; ++i) {
            bailArray[i].dispose();
          }

          if (hitcount > highHit) {
            highHit = hitcount;
            localStorage.highHit = highHit;
          }

          // ui = levelScreen();

          // Create game over Popup.
          ui = makeGameOverPopUp(hitcount, highHit, restartBtn, PopUp);
          // ui = levelScreen();
          ui.getControlByName("restart").onPointerClickObservable.add(() => {
            //Preloading restart btn and popUp
            restartBtn = Button.CreateImageOnlyButton(
              "restart",
              "assets/restart_btn.png"
            );
            PopUp = new Image("popUp", "assets/game_popup.png");

            //clear all timeouts
            var id = window.setTimeout(function () {}, 0);
            while (id--) {
              window.clearTimeout(id); // will do nothing if no timeout with id is present
            }

            ui.dispose();
            [scoreText, timerText] = makeGameUI(backBtn);
            // Start the gamePlay.
            initGame();
          });
        }
      }
    }
  });

  // Uncomment this To show the inspector panel
  // Inspector.Show(scene, {});
}

main();
