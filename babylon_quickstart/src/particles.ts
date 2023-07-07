import { ParticleSystem, Texture } from "@babylonjs/core"
import {scene} from "./scene"

export const createParticle = () => {
    const particleSystem = new ParticleSystem("particles", 1, scene);
    particleSystem.particleTexture = new Texture("assets/fire-particles.png", scene);

    return particleSystem;
}