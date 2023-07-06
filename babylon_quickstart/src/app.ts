import { AmmoJSPlugin, Color3,  Curve3, Mesh, PointerDragBehavior, SceneLoader, StandardMaterial, Texture, Vector3 } from "@babylonjs/core";
import Ammo from "ammojs-typed";
import {
  scene,
  engine,
  applyImpulse,
} from "./scene";
import { makeSphere } from "./ball";
import { makeCylinder } from "./cylinder";
import { makePlatform } from "./platform";
import { AdvancedDynamicTexture } from "@babylonjs/gui";
import "@babylonjs/loaders"
import { createParticle } from "./particles";
import { makeGround } from "./ground";

async function main(): Promise<void> {
  const ammo = await Ammo();
  const physics: AmmoJSPlugin = new AmmoJSPlugin(true, ammo);
  scene.enablePhysics(new Vector3(0, -9.81, 0), physics);

  const laneLength = 90;
  const ballSize = 1;


  const ground = makeGround();

  var groundMat = new StandardMaterial("groundMat");
  groundMat.diffuseColor = Color3.Green();
  ground.material = groundMat


  makePlatform(laneLength, ballSize);

  // const _squaredWalls = await SceneLoader.ImportMeshAsync('', '', cubeMesh, scene, undefined, '.glb');
  const advancedTextures = [
    AdvancedDynamicTexture.CreateFullscreenUI("myUI", true, scene),
  ];

  var ball = makeSphere(ballSize);
  var ballMat = new StandardMaterial("ballTexture", scene);
  ballMat.diffuseTexture = new Texture("https://cdn.dribbble.com/users/124935/screenshots/4042789/media/06028ada246638b0b62c7966f9d4a251.png");
  ball.material = ballMat;

  // Create and Play the particle effect.

  // var particle = createParticle();

  // particle.emitter = ball.getAbsolutePosition();

  // particle.start();

  // ball.actionManager = new ActionManager(scene);

  // ball.actionManager.registerAction(new ExecuteCodeAction(ActionManager.OnKeyUpTrigger, (event) => {
  //     console.log("Touch start position ", event.pointerX);
  // }))
  
  // Ball swiping logic.
  var pointerDragBehavior = new PointerDragBehavior();
  ball.addBehavior(pointerDragBehavior);

  pointerDragBehavior.useObjectOrientationForDragging = false;
  pointerDragBehavior.updateDragPlane = false;
  pointerDragBehavior.moveAttached = false;

  var SwipeStart : Vector3;
  var SwipeEnd : Vector3;

  var cylinderArray : Mesh[] = [];

  var startTime : number;

  pointerDragBehavior.onDragStartObservable.add((event) => {
      SwipeStart = event.dragPlanePoint;
      startTime = Date.now();
  })

  pointerDragBehavior.onDragEndObservable.add((event) => {

    ball.removeBehavior(pointerDragBehavior);

    SwipeEnd = event.dragPlanePoint;

    var duration = (Date.now() - startTime) / 1000;
    console.log("Swipestart ", SwipeStart);
    console.log("Swipeend ", SwipeEnd);
    console.log("Duration ", duration);
    

    var direction = SwipeEnd.subtract(SwipeStart).normalize();
    
    console.log("Direction ", direction)
    
   if(direction.y > 0.5 && SwipeEnd.y > 4.5 && duration < 1) {
     applyImpulse(ball, calcPower(duration), direction)
    }
    else {
     applyImpulse(ball, 0, direction)
   }

   setTimeout(() => {

      for(let i=0; i<cylinderArray.length; ++i) {
          cylinderArray[i].dispose();
      }

      ball.physicsImpostor.dispose();
      ball.rotation = Vector3.Zero();
      ball.position.x = 0;
      ball.position.y = 5;
      ball.position.z = -laneLength * 0.1;
      ball.addBehavior(pointerDragBehavior);

      cylinder = makeCylinder();
      var cylinderMat = new StandardMaterial("cylinderMat", scene);
      cylinderMat.diffuseTexture = new Texture("https://static.vecteezy.com/system/resources/thumbnails/002/174/599/small/realistic-brown-wood-template-free-vector.jpg", scene);
      cylinder.material = cylinderMat;
      rackPins();
      cylinder.dispose();
      
   }, 5000);
})


const calcPower = (duration : number) : number => {

   var power = Math.abs(600 - (duration * 600));

   console.log("Power is ", power);

   return power;
}




  // var button = createButton();
  // advancedTextures[0].addControl(button);

  // var text1 = createText("1. Click on the BOWL button to throw the ball")
  // advancedTextures[0].addControl(text1)

  // var text2 = createText("2. Red bar is for rotation and white bar is for setting power");
  // advancedTextures[0].addControl(text2);

  ball.position.y = 5;
  ball.position.z = -laneLength * 0.1;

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
  var cylinderMat = new StandardMaterial("cylinderMat", scene);
  cylinderMat.diffuseTexture = new Texture("https://static.vecteezy.com/system/resources/thumbnails/002/174/599/small/realistic-brown-wood-template-free-vector.jpg", scene);
  cylinder.material = cylinderMat;

  // var pinShape = makePinShape(smoothShape);

  var pinPositions = [
    new Vector3(0, 0.3, 35),
    new Vector3(-0.5, 0.3, 35),
    new Vector3(0.5, 0.3, 35),
    // new Vector3(-1, 0.3, 39),
    // new Vector3(0, 0.3, 39),
    // new Vector3(1, 0.3, 39),
    // new Vector3(-1.5, 0.3, 41),
    // new Vector3(-0.5, 0.3, 41),
    // new Vector3(0.5, 0.3, 41),
    // new Vector3(1.5, 0.3, 41),
  ];

  const rackPins = () => {
    for (var i = 0; i < 3; i++) {
      // var pinClone = pinShape.clone("pinClone" + i);
      // pinClone.position = pinPositions[i];
      // pinClone.visibility = 0;

      var cylinderClone = cylinder.clone("cylinderClone" + i);
      cylinderClone.position.x = pinPositions[i].x;
      cylinderClone.position.z = pinPositions[i].z;
      cylinderClone.position.y = 0.8;

      cylinderArray.push(cylinderClone);

      // pinClone.setParent(cylinderClone);
    }
  };

  // Arrange the pins.
  rackPins();

  // pinShape.dispose();
  cylinder.dispose();

  var frameRate = 30;

  // var arrow = createArrow(scene);

  // var powerMeter = createPowerMeter(scene);
  // scene.beginAnimation(powerMeter, 0, 2 * frameRate, true);
  

  // button.onPointerUpObservable.add(() => {
    
  //   let random = Math.random();

  //   console.log(random);
  //   // ball.position.x = 0.3 + 8 * arrow.rotation.y;

  //   if(button.textBlock.text == "BOWL") {
  //     scene.stopAllAnimations();
  //     applyImpulse(ball, 300 * powerMeter.scaling.z, arrow.rotation.y);
  //     console.log("Arrow Y rotation ", arrow.rotation.y);
  //     console.log("Arrow Y pos ", arrow.position.y)
  //     button.isEnabled = false;
  //     button.alpha = 0;
  //   }

  //   if(button.textBlock.text == "SET ROTATION") {
  //     scene.stopAnimation(arrow, "arrowAnim")
  //     button.textBlock.text = "BOWL";
  //   }

  //   if(button.textBlock.text == "SET POWER") {
  //     scene.stopAnimation(powerMeter, "powerMeterAnim")
  //     scene.beginAnimation(arrow, 0, 2 * frameRate, true);
  //     button.textBlock.text = "SET ROTATION"
  //   }

   

    // scene.stopAllAnimations();

    // setTimeout(() => {
    //   button.isEnabled = true;
    //   button.alpha = 1;

    //   scene.beginAnimation(arrow, 0, 2 * frameRate, true);
    //   scene.beginAnimation(powerMeter, 0, 2 * frameRate, true);

    //   ball.physicsImpostor.dispose();

    //   ball.position.x = 0;
    //   ball.position.y = 2;
    //   ball.position.z = -laneLength * 0.25;
    // }, 7000);
  // });

  // run the main render loop
  engine.runRenderLoop(() => scene.render());
}

main();
