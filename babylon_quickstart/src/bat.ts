import { PhysicsImpostor, SceneLoader, Vector3} from "@babylonjs/core"
import {scene} from "./scene"

export const makeBat = () => {

    SceneLoader.ImportMeshAsync("", "assets/", "cricket_bat.babylon", scene).then((batMesh) => {
          console.log(batMesh.meshes);

          batMesh.meshes[0].position = new Vector3(0, -4, 35);

          batMesh.meshes[1].scaling = new Vector3(4, 4, 4)


          var hitBat = batMesh.meshes[1];


        //   hitBat.scaling = new Vector3(hitBat.scaling.x + 1, hitBat.scaling.y + 1, hitBat.scaling.z + 1)

          hitBat.physicsImpostor = new PhysicsImpostor(hitBat, PhysicsImpostor.BoxImpostor, {mass : 0, restitution : 0.02, friction : 0.5});

          return hitBat;
    })

}