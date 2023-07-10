import { MeshBuilder, PhysicsImpostor } from "@babylonjs/core";
import {scene} from "./scene"

export const makeGround = () => {
    const ground = MeshBuilder.CreateGround("ground", {width : 300, height : 300}, scene);
    ground.position.z = 3;
    ground.position.y = -3;


    console.log("This is ground ", ground);

    ground.physicsImpostor = new PhysicsImpostor(
        ground,
        PhysicsImpostor.PlaneImpostor,
        { mass: 0, restitution: 0.02, friction : 0.5 },
        scene
      );

      return ground;
  
}