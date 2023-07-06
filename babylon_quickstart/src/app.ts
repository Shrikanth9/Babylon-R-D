import { AmmoJSPlugin, Color3, Mesh, PointerDragBehavior, StandardMaterial, Texture, Vector3 } from "@babylonjs/core";
import Ammo from "ammojs-typed";
import {
  scene,
  engine,
  applyImpulse,
} from "./scene";
import { makeSphere } from "./ball";
import { makeCylinder } from "./cylinder";
import { makePlatform } from "./platform";
import "@babylonjs/loaders"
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

  // const _squaredWalls = await SceneLoader.ImportMeshAsync('', '/assets/', "fire-particles", scene);

  // console.log(_squaredWalls);


  var ball = makeSphere(ballSize);
  var ballMat = new StandardMaterial("ballTexture", scene);
  ballMat.diffuseTexture = new Texture("https://cdn.dribbble.com/users/124935/screenshots/4042789/media/06028ada246638b0b62c7966f9d4a251.png");
  ball.material = ballMat;

  // Create and Play the particle effect.
  // var particle = createParticle();
  // particle.emitter = ball.getAbsolutePosition();
  // particle.start();

  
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

  ball.position.y = 5;
  ball.position.z = -laneLength * 0.1;
  

  var cylinder = makeCylinder();
  var cylinderMat = new StandardMaterial("cylinderMat", scene);
  cylinderMat.diffuseTexture = new Texture("https://static.vecteezy.com/system/resources/thumbnails/002/174/599/small/realistic-brown-wood-template-free-vector.jpg", scene);
  cylinder.material = cylinderMat;

  // var pinShape = makePinShape(smoothShape);

  var pinPositions = [
    new Vector3(0, 0.3, 35),
    new Vector3(-0.5, 0.3, 35),
    new Vector3(0.5, 0.3, 35),
  ];

  const rackPins = () => {
    for (var i = 0; i < 3; i++) {
      var cylinderClone = cylinder.clone("cylinderClone" + i);
      cylinderClone.position.x = pinPositions[i].x;
      cylinderClone.position.z = pinPositions[i].z;
      cylinderClone.position.y = 0.8;

      cylinderArray.push(cylinderClone);
    }
  };

  // Arrange the pins.
  rackPins();

  cylinder.dispose();

  // run the main render loop
  engine.runRenderLoop(() => scene.render());
}

main();
