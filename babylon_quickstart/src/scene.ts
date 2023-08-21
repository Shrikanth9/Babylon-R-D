import {
  Color4,
  Vector3,
  Mesh,
  Scene,
  Engine,
  ArcRotateCamera,
  HemisphericLight,
  PhysicsAggregate,
  PhysicsShapeType,
} from "@babylonjs/core";
import { configData } from "./config";

function createCamera(canvas: HTMLCanvasElement, scene: Scene) {
  const alpha = -Math.PI / 2;
  const beta = Math.PI * 0.515;
  const radius = 20;
  const target: Vector3 = new Vector3(0, 2, 0);

  const camera = new ArcRotateCamera(
    "Camera",
    alpha,
    beta,
    radius,
    target,
    scene
  );

  camera.detachControl();

  camera.storeState();

  return camera;
}

function createLight(scene: Scene): void {
  new HemisphericLight("light", new Vector3(1, 1, 0), scene);
}

function setBackground(scene: Scene): void {
  scene.clearColor = new Color4(0, 0, 0, 1);
}

function createCanvas() {
  // const div = document.body.appendChild();
  const canvas = document.createElement("canvas");
  canvas.id = "gameCanvas";
  canvas.style.position = "absolute";
  canvas.style.left = "50%";
  canvas.style.top = "50%";
  canvas.style.transform = "translate(-50%, -50%)";
  document.body.appendChild(canvas);

  return resize(canvas);
}

function makeScene(): Scene {
  const scene = new Scene(engine);
  // createCamera(canvas, scene);
  createLight(scene);
  setBackground(scene);

  return scene;
}

function resize(canvas: HTMLCanvasElement) {
  // var canvas = document.querySelector("canvas");
  var windowWidth = window.innerWidth;
  var windowHeight = window.innerHeight;
  var windowRatio = windowWidth / windowHeight;
  var gameRatio = 1080 / 1920;

  if (windowRatio < gameRatio) {
    canvas.style.width = windowWidth + "px";
    canvas.style.height = windowWidth / gameRatio + "px";
  } else {
    canvas.style.width = windowHeight * gameRatio + "px";
    canvas.style.height = windowHeight + "px";
  }

  return canvas;
}

export const applyForceToBall = (
  sphere: Mesh,
  power: number,
  angle: Vector3,
  start: Vector3,
  end: Vector3,
  curLevel : number,
  ballGravity : number,
  distance : number,
  duration : number
) => {
  // const forceDir = new Vector3(
  //   angle.x * power * configData.Levels[curLevel].FORCE_DIRECTION_MULTIPLES.x,
  //   end.y * power * configData.Levels[curLevel].FORCE_DIRECTION_MULTIPLES.y,
  //   angle.z * power * configData.Levels[curLevel].FORCE_DIRECTION_MULTIPLES.z
  // );


  const forceDir = new Vector3(
    angle.x * power * configData.Levels[curLevel].FORCE_DIRECTION_MULTIPLES.x,
    distance * configData.Levels[curLevel].FORCE_DIRECTION_MULTIPLES.y,
    angle.z * power * configData.Levels[curLevel].FORCE_DIRECTION_MULTIPLES.z
  )

  // sphere.physicsImpostor = new PhysicsImpostor(
  //   sphere,
  //   PhysicsImpostor.SphereImpostor,
  //   { mass: 10, restitution: 5 },
  //   scene
  // );

  var bounciness : number = 1 + power * configData.Levels[curLevel].BOUNCINESS_MULTIPLE / configData.Levels[curLevel].MAX_POWER

  console.log("Bouncines ", bounciness);
  

  var sphereAggregate = new PhysicsAggregate(
    sphere,
    PhysicsShapeType.SPHERE,
    {mass : 11, restitution : bounciness},
    scene
  );


  // sphereAggregate.body.setLinearDamping(0.5);
  // sphereAggregate.body.setGravityFactor(4)

  var spin = end.x > start.x ? -configData.Levels[curLevel].SPIN :  configData.Levels[curLevel].SPIN;
  
  sphereAggregate.body.setAngularVelocity(new Vector3(1000, 1000, spin))
  sphereAggregate.body.applyForce(forceDir, sphere.getAbsolutePosition())
  sphereAggregate.body.setGravityFactor(ballGravity);

  console.log(ballGravity);
  
  
  // sphereAggregate.body.applyForce(forceDir, end.subtract(start))
  // sphereAggregate.body.applyForce(forceDir, end.subtract(start));
  // sphereAggregate.body.setLinearVelocity(new Vector3(angle.x * 50, end.y * 50, 150))
  // sphereAggregate.body.setAngularDamping(15000);


  // sphere.physicsImpostor.applyForce(
  //   impulseDirection,
  //   sphere.getAbsolutePosition()
  // );

  return sphereAggregate;
};

export const canvas = createCanvas();
export const engine = new Engine(canvas, true);
export const scene = makeScene();
export const camera = createCamera(canvas, scene);
