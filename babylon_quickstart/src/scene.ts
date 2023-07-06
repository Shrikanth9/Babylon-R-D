import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  Color4,
  MeshBuilder,
  StandardMaterial,
  Color3,
  Animation,
  Tools,
  PhysicsImpostor,
  Mesh,
  IAnimationKey,
} from "@babylonjs/core";

function createCamera(canvas: HTMLCanvasElement, scene: Scene): void {
  const alpha = -Math.PI / 2;
  const beta = Math.PI / 2.5;
  const radius = 20;
  const target: Vector3 = new Vector3(0, 2, 0);

  new ArcRotateCamera(
    "Camera",
    alpha,
    beta,
    radius,
    target,
    scene
  ).attachControl(canvas, true);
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
  createCamera(canvas, scene);
  createLight(scene);
  setBackground(scene);

  return scene;
}

export const createArrow = function (scene: Scene) {
  var arrow = MeshBuilder.CreateGround(
    "arrow",
    { width: 0.5, height: 2 },
    scene
  );
  arrow.position = new Vector3(0, 2, -10);

  var arrowMat = new StandardMaterial("arrowMat");
  arrowMat.diffuseColor = Color3.Red();
  arrow.material = arrowMat;

  const frameRate = 30;
  const arrowAnim = new Animation(
    "arrowAnim",
    "rotation.y",
    frameRate,
    Animation.ANIMATIONTYPE_FLOAT,
    Animation.ANIMATIONLOOPMODE_CYCLE
  );
  const keyFrames = [];
  keyFrames.push({
    frame: 0,
    value: Tools.ToRadians(25),
  });
  keyFrames.push({
    frame: frameRate,
    value: Tools.ToRadians(-25),
  });
  keyFrames.push({
    frame: 2 * frameRate,
    value: Tools.ToRadians(25),
  });
  arrowAnim.setKeys(keyFrames);
  arrow.animations.push(arrowAnim);

  return arrow;
};

export const createPowerMeter = function (scene: Scene) {
  var powerMeter = MeshBuilder.CreateGround(
    "powerMeter",
    { width: 0.5, height: 1 },
    scene
  );
  powerMeter.position = new Vector3(-5, 2, -10);

  const frameRate = 30;
  var powerMeterAnim = new Animation(
    "powerMeterAnim",
    "scaling.z",
    frameRate,
    Animation.ANIMATIONTYPE_FLOAT,
    Animation.ANIMATIONLOOPMODE_CYCLE
  );
  const keyFrames : IAnimationKey[] = [];
  keyFrames.push({
    frame: 0,
    value: 0,
  });
  keyFrames.push({
    frame: frameRate,
    value: 2,
  });
  keyFrames.push({
    frame: 2 * frameRate,
    value: 0,
  });
  powerMeterAnim.setKeys(keyFrames);
  powerMeter.animations.push(powerMeterAnim);

  return powerMeter;
};



export const applyImpulse = (sphere: Mesh, power: number, direction : Vector3) => {
  const impulseDirection = new Vector3(0.5 * direction.x, direction.y * 0.05, 2 * direction.z);

  sphere.physicsImpostor = new PhysicsImpostor(
    sphere,
    PhysicsImpostor.SphereImpostor,
    { mass: 10, restitution: 5},
    scene
  );

  sphere.physicsImpostor.applyImpulse(
    impulseDirection.scale(power),
    sphere.getAbsolutePosition()
  );
};

export const canvas = createCanvas();
export const engine = new Engine(canvas, true);
export const scene = makeScene();
