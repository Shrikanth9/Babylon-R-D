import {
  Vector3,
  Mesh,
  PointerDragBehavior,
  Sound,
  HavokPlugin,
  PhysicsAggregate,
  PhysicsShapeType,
} from "@babylonjs/core";
import { scene, engine, applyForceToBall, camera, canvas } from "./scene";
import { makeSphere } from "./ball";
import { makeStump } from "./stump";
import { makePlatform } from "./platform";
import { makeGround } from "./ground";
import { makeHomeUI, makeGameUI, makeGameOverPopUp, levelScreen } from "./ui";
import { makeBails } from "./bails";
import HavokPhysics from "@babylonjs/havok";
import { Button, TextBlock, Image, Control } from "@babylonjs/gui";
import { configData } from "./config";


async function main(): Promise<void> {
  var curLevel = 0;

  var stumpHitCount = 0;

  var laneAggregate: PhysicsAggregate;

  const distanceThreshold = configData.Levels[0].DISTANCE_THRESHOLD;
  const durationThreshold = configData.Levels[0].DURATION_THRESHOLD;

  // Adding Havoc physics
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

  // Create a ground.
  var ground1: Mesh = makeGround();
  ground1.position = configData.Levels[0].GROUND_1_POSITION;

  var groundAggregate = new PhysicsAggregate(
    ground1,
    PhysicsShapeType.MESH,
    configData.Levels[0].GROUND_PHYSICS
  );

  //Preloading assets
  var image1 = new Image("logo", "assets/logo.png");
  var playBtn = Button.CreateImageOnlyButton("play", "assets/play.png");

  var levelBtnArr: Button[] = [];

  for (let i = 1; i <= 3; ++i) {
    var level = Button.CreateImageOnlyButton(
      `level ${i}`,
      `assets/difficult_${i}.png`
    );

    level.height = `${canvas.width / 5}px`;
    level.width = `${canvas.width / 4}px`;
    level.color = "transparent";
    level.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_LEFT;
    level.left = `${7 + (i - 1) * 30}%`;

    levelBtnArr[i - 1] = level;
  }

  playBtn.color = "transparent";

  //Create HomeUI.
  var ui = makeHomeUI(image1, playBtn);

  var restartBtn = Button.CreateImageOnlyButton(
    "restart",
    "assets/restart_btn.png"
  );
  var PopUp = new Image("popUp", "assets/game_popup.png");

  var BG = new Image("bg", "assets/black_screen.png");
  BG.alpha = 0.5;

  var backBtn = Button.CreateImageOnlyButton(
    "back_btnn",
    "assets/back_btn.png"
  );
  backBtn.color = "transparent";
  backBtn.verticalAlignment = Control.VERTICAL_ALIGNMENT_TOP;
  backBtn.width = `${canvas.width / 8}px`;
  backBtn.height = `${canvas.width / 8}px`;
  backBtn.top = "1%";

  // Back button clicked event.
  backBtn.onPointerClickObservable.add(() => {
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

    //clear all timeouts
    var id = window.setTimeout(function () { }, 0);
    while (id--) {
      window.clearTimeout(id); // will do nothing if no timeout with id is present
    }

    var levelBtnClone: Control[] = [];

    for (let i = 1; i <= 3; ++i) {
      levelBtnClone[i - 1] = levelBtnArr[i - 1].clone();
    }

    ui = levelScreen(levelBtnClone, BG);

    for (let i = 1; i <= 3; ++i) {
      levelBtnClone[i - 1].onPointerClickObservable.add(() => {
        ui.dispose();

        [scoreText, timerText] = makeGameUI(backBtn);
        curLevel = i - 1;
        console.log("Config Data ", configData.Levels[curLevel]);

        // Start the gamePlay.
        initGame();

        for (let i = 0; i < 3; ++i) {
          levelBtnClone[i].dispose();
        }
      });
    }
  });

  restartBtn.color = "transparent";

  // Play button event.
  ui.getControlByName("play").onPointerClickObservable.add(() => {
    // Load sound effects.
    setTimeout(() => {
      swipeMusic = new Sound("swipe", "./assets/swipe.mp3", scene);
      hitMusic = new Sound("hit", "./assets/hit.mp3", scene);
    }, configData.Levels[0].MUSIC_LOAD_DELAY);

    // Create GamePlay UI.
    ui.dispose();
    var levelBtnClone: Control[] = [];

    for (let i = 1; i <= 3; ++i) {
      levelBtnClone[i - 1] = levelBtnArr[i - 1].clone();
    }

    ui = levelScreen(levelBtnClone, BG);
    for (let i = 1; i <= 3; ++i) {
      ui.getControlByName(`level ${i}`).onPointerClickObservable.add(() => {
        ui.dispose();

        [scoreText, timerText] = makeGameUI(backBtn);
        curLevel = i - 1;

        console.log("ConfigData ", configData.Levels[curLevel]);

        // Start the gamePlay.
        initGame();

        for (let i = 0; i < 3; ++i) {
          levelBtnClone[i].dispose();
        }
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

  ball = makeSphere(0.6);
  ball.isVisible = false;

  stump = makeStump();
  stump.isVisible = false;

  bail = makeBails();
  bail.isVisible = false;

  // Create Pitch
  laneAggregate = makePlatform(laneLength, ballSize, curLevel);

  // Arrange the stumps.
  const rackStumps = () => {
    for (var i = 0; i < 3; i++) {
      var stumpClone = stump.clone("cylinderClone" + i);
      stumpClone.position.x = stumpPositions[i].x;
      stumpClone.position.z = stumpPositions[i].z;
      stumpClone.position.y = 0;
      stumpAggregate[i] = new PhysicsAggregate(
        stumpClone,
        PhysicsShapeType.CYLINDER,
        configData.Levels[curLevel].STUMP_PHYSICS,
        scene
      );

      stumpArray[i] = stumpClone;
    }
  };

  // Arrange the bails.
  const rackBails = () => {
    for (var i = 0; i < 2; i++) {
      var bailClone = bail.clone("bailClone" + i);
      bailClone.position.x = bailsPositions[i].x;
      bailClone.position.z = bailsPositions[i].z;
      bailClone.position.y = 1.5;

      bailAggregate[i] = new PhysicsAggregate(
        bailClone,
        PhysicsShapeType.CYLINDER,
        configData.Levels[curLevel].BAILS_PHYSICS,
        scene
      );

      bailArray[i] = bailClone;
    }
  };

  // Start the game.
  const initGame = async () => {
    if (ball.isDisposed()) ball = makeSphere(ballSize);
    else ball.isVisible = true;

    // Fetch or add highscore.
    localStorage[`${curLevel}`]
      ? (highHit = localStorage[`${curLevel}`])
      : (localStorage[`${curLevel}`] = highHit);

    stumpPositions = configData.Levels[curLevel].STUMP_POSITIONS;
    bailsPositions = configData.Levels[curLevel].BAILS_POSITIONS;

    // Create Pitch
    laneAggregate = makePlatform(laneLength, ballSize, curLevel);

    ball.position = new Vector3(
      Math.random() * 0.5 - 0.25,
      0.3,
      -configData.Levels[0].LANE_LENGTH * 0.17
    );

    initBallSwipe();
    remainingSecs = configData.Levels[curLevel].REMAINING_SECS;

    if (stump.isDisposed()) {
      stump = makeStump();
    } else {
      stump.isVisible = true;
    }

    if (bail.isDisposed()) {
      bail = makeBails();
    }
    else {
      bail.isVisible = true;
    }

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

  // Initialize ball swiping events and collison checkings.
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

      let isLeft = (direction.x <= 0) ? true : false;

      if (
        distance > distanceThreshold &&
        duration < durationThreshold &&
        SwipeEnd.z > SwipeStart.z
      ) {// swipe is confirmed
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
              var id = window.setTimeout(function () { }, 0);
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

            stumpHitCount++;
            console.log(stumpHitCount);
            console.log(collisionEvent);

            dampenStumpVel(stumpAggregate);//stop stump from flying off on collision 

            //clear all timeouts
            var id = window.setTimeout(function () { }, 0);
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

        groundObserver.addOnce(() => {
          //clear all timeouts
          var id = window.setTimeout(function () { }, 0);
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
    });
  };

  // Reset ball and stumps to its original state.
  const resetBallStumps = (
    sphereAggregate: PhysicsAggregate,
    pointerDragBehavior: PointerDragBehavior
  ) => {
    if (!remainingSecs || !sphereAggregate) {
      return;
    }

    stumpHitCount = 0;
    for (let i = 0; i < stumpArray.length; ++i) {
      stumpArray[i].dispose();
    }

    for (let i = 0; i < bailArray.length; ++i) {
      bailArray[i].dispose();
    }

    sphereAggregate.dispose();
    ball.rotation = Vector3.Zero();
    ball.position = new Vector3(
      Math.random() * 0.5 - 0.25,
      0.3,
      -configData.Levels[0].LANE_LENGTH *
      configData.Levels[0].LANE_LENGTH_MULTIPLE
    );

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
    var swipeSpeed = distance / (duration + 0.0001);

    swipeSpeed = Math.ceil(swipeSpeed / 5) * 5;
    var power =
      configData.Levels[curLevel].POWER_ADDITIVE +
      swipeSpeed * configData.Levels[curLevel].POWER_MULTIPLE;

    console.log("%c SwipeSpeed : ", "color : red;", swipeSpeed);

    if (power < configData.Levels[curLevel].MIN_POWER)
      power = configData.Levels[curLevel].MIN_POWER;

    if (power > configData.Levels[curLevel].MAX_POWER)
      power = configData.Levels[curLevel].MAX_POWER;

    console.log("Power is ", power);

    return power;
  };

  const dampenStumpVel = (stumpAggregate: PhysicsAggregate[]) => {
    for (let i = 0; i < 3; i++) {
      stumpAggregate[i].body.setLinearDamping(100);
      stumpAggregate[i].body.setAngularDamping(10);
      stumpAggregate[i].body.setGravityFactor(50);
    }
  }

  // Remove loading UI when scene is completely loaded.
  scene.executeWhenReady(() => {
    let prg = document.getElementById("prg")
    let node = document.getElementById("animate");
    node.remove();
  });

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
            localStorage[`${curLevel}`] = highHit;
          }

          // Create game over Popup.

          var restartBtnClone = restartBtn.clone();
          ui = makeGameOverPopUp(hitcount, highHit, restartBtnClone, PopUp);
          ui.getControlByName("restart").onPointerClickObservable.add(() => {
            //clear all timeouts
            var id = window.setTimeout(function () { }, 0);
            while (id--) {
              window.clearTimeout(id); // will do nothing if no timeout with id is present
            }

            ui.dispose();
            restartBtnClone.dispose();
            console.log(restartBtn.image, PopUp);

            [scoreText, timerText] = makeGameUI(backBtn);
            // Start the gamePlay.
            initGame();
          });
        }
      }
    }
  });
}

main();
