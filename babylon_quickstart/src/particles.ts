import { Color4, ParticleSystem, Texture, Vector3 } from "@babylonjs/core";
import { scene } from "./scene";

export const createParticle = () => {
  var particleSystem = new ParticleSystem("particles", 1000, scene);
  particleSystem.particleTexture = new Texture("assets/flare.png", scene);
  //   particleSystem.minEmitBox = new Vector3(-0.5, 1, -0.5); // Starting all from
  //   particleSystem.maxEmitBox = new Vector3(0.5, 1, 0.5); // To...

  particleSystem.color1 = new Color4(0.1, 0.1, 0.1, 1.0);
  particleSystem.color2 = new Color4(0.1, 0.1, 0.1, 1.0);
  particleSystem.colorDead = new Color4(0, 0, 0, 0.0);

  particleSystem.minSize = 0.3;
  particleSystem.maxSize = 1;

  particleSystem.minLifeTime = 0.3;
  particleSystem.maxLifeTime = 1.5;

  particleSystem.emitRate = 350;

  // Blend mode : BLENDMODE_ONEONE, or BLENDMODE_STANDARD
  particleSystem.blendMode = ParticleSystem.BLENDMODE_ONEONE;

  particleSystem.gravity = new Vector3(0, 0, 0);

  particleSystem.direction1 = new Vector3(-1.5, -1.5, 8);
  particleSystem.direction2 = new Vector3(1.5, 1.5, 8);

  particleSystem.minAngularSpeed = 0;
  particleSystem.maxAngularSpeed = Math.PI;

  particleSystem.minEmitPower = 0.5;
  particleSystem.maxEmitPower = 1.5;
  particleSystem.updateSpeed = 0.005;

  return particleSystem;
};
