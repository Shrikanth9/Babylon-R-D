import { Mesh, MeshBuilder, PhysicsImpostor } from '@babylonjs/core'
import { scene } from './scene'

export function makeGround(width : number, height : number): Mesh {
    const ground = MeshBuilder.CreateGround(
        'ground',
        { width: width, height: height },
        scene
    )

    ground.physicsImpostor = new PhysicsImpostor(
        ground,
        PhysicsImpostor.PlaneImpostor,
        { mass: 0, restitution: 0.2, friction : 0.1},
        scene
    )

    return ground
}
