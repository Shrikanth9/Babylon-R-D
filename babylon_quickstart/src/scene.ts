import { Color4 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { PhysicsImpostor } from "@babylonjs/core/Physics/v1/physicsImpostor";
import { Mesh } from "@babylonjs/core/Meshes";
import { Scene} from "@babylonjs/core/scene";
import { Engine } from "@babylonjs/core/Engines/engine";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { Sound } from "@babylonjs/core";

function createCamera(canvas: HTMLCanvasElement, scene: Scene) {
  const alpha = -Math.PI / 2;
  const beta = Math.PI / 2;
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

export const applyImpulseToBall = (
  sphere: Mesh,
  power: number,
  direction: Vector3
) => {
  const impulseDirection = new Vector3(
    0.1 * direction.x,
    direction.y * 0.05,
    2 * direction.z
  );

  sphere.physicsImpostor = new PhysicsImpostor(
    sphere,
    PhysicsImpostor.SphereImpostor,
    { mass: 10, restitution: 5 },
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
export const camera = createCamera(canvas, scene);
