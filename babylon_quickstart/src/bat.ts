import { Scene } from "@babylonjs/core/scene"
import { AbstractMesh } from "@babylonjs/core/Meshes";
import { SceneLoader } from "@babylonjs/core/Loading/sceneLoader";
import { PhysicsImpostor } from "@babylonjs/core/Physics/v1/physicsImpostor";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Mesh } from "@babylonjs/core/Meshes";
import { scene } from "./scene";

export const makeBat = async () => {
  var physicsRoot = await SceneLoader.ImportMeshAsync(
    "",
    "assets/",
    "updated_cricket_bat.glb",
    scene
  ).then((batMeshes) => {
    var physicsRoot = makePhysicsObject(batMeshes.meshes, scene, 0.5);

    return physicsRoot;
  });

  return physicsRoot;
};

function makePhysicsObject(
  newMeshes: AbstractMesh[],
  scene: Scene,
  scaling: number
) {
  // Create physics root and position it to be the center of mass for the imported mesh
  var physicsRoot = new Mesh("physicsRoot", scene);
  physicsRoot.addChild(newMeshes[1]);

  console.log(newMeshes);

  // Add all root nodes within the loaded gltf to the physics root
  newMeshes.forEach((m: AbstractMesh) => {
    if (m.parent == null) {
      physicsRoot.addChild(m);
    }
  });

  newMeshes[1].physicsImpostor = new PhysicsImpostor(
    newMeshes[1],
    PhysicsImpostor.BoxImpostor,
    { mass: 0 },
    scene
  );

  physicsRoot.rotation.y = Math.PI / 2;
  // Scale the root object and turn it into a physics impsotor
  physicsRoot.scaling.scaleInPlace(scaling);
  physicsRoot.position = new Vector3(0, 3, 25);
  // physicsRoot.position.z += 20;
  physicsRoot.physicsImpostor = new PhysicsImpostor(
    physicsRoot,
    PhysicsImpostor.BoxImpostor,
    { mass: 0 },
    scene
  );

  return physicsRoot;
}
