import { ParticleSystem, Texture } from "@babylonjs/core"
import {scene} from "./scene"

export const createParticle = () => {
    const particleSystem = new ParticleSystem("particles", 2000, scene);
    particleSystem.particleTexture = new Texture("https://img1a.flixcart.com/linchpin-web/batman-returns/firered.plist", scene);

    return particleSystem;
}