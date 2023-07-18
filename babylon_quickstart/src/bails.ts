import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { PhysicsImpostor} from "@babylonjs/core/Physics/v1/physicsImpostor"
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import {scene} from "./scene"


export const makeBails = () => {
    var bails = MeshBuilder.CreateCylinder(
        "cylinder",
        { diameter: 0.32, height: 3 },
        scene
      );
      bails.position = new Vector3(0, 0.8, 20);
    
      bails.physicsImpostor = new PhysicsImpostor(
        bails,
        PhysicsImpostor.CylinderImpostor,
        { mass: 2, restitution: 0.02, friction: 0.5 },
        scene
      );
    
      return bails;
}