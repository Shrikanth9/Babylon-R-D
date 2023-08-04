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
  const canvas = document.createElement("canvas");
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.id = "gameCanvas";
  document.body.appendChild(canvas);
  return canvas;
}

function makeScene(): Scene {
  const scene = new Scene(engine);
  // createCamera(canvas, scene);
  createLight(scene);
  setBackground(scene);

  return scene;
}

export const applyForceToBall = (
  sphere: Mesh,
  power: number,
  direction: Vector3,
  angle: Vector3,
  start : Vector3,
  end : Vector3
) => { 
  const forceDir = new Vector3(
    angle.x * power * 3.5,
    end.y * power * 2,
    angle.z * power
  );

  // sphere.physicsImpostor = new PhysicsImpostor(
  //   sphere,
  //   PhysicsImpostor.SphereImpostor,
  //   { mass: 10, restitution: 5 },
  //   scene
  // );

  var sphereAggregate = new PhysicsAggregate(
    sphere,
    PhysicsShapeType.SPHERE,
    { mass: 13, restitution: 1, },
    scene
  );


  sphereAggregate.body.applyForce(
    forceDir,
    sphere.getAbsolutePosition()
  );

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
