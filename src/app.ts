import "@babylonjs/core/Debug/debugLayer";
import "@babylonjs/inspector";
import "@babylonjs/loaders/glTF";
import { Animation, Engine, Scene, Vector3, Vector4, HemisphericLight, Mesh, MeshBuilder, ArcRotateCamera, StandardMaterial, Color3, Texture } from "@babylonjs/core";
import earcut from "earcut"
class App {
    constructor() {
        // create the canvas html element and attach it to the webpage
        var canvas = document.createElement("canvas");
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.id = "gameCanvas";
        document.body.appendChild(canvas);


        const buildBox = (width : number) => {
            const faceUV = Array();

            const boxMat = new StandardMaterial("boxMat");

            if (width == 2) {

                boxMat.diffuseTexture = new Texture("https://assets.babylonjs.com/environments/semihouse.png", scene)

                faceUV[0] = new Vector4(0.6, 0.0, 1.0, 1.0); //rear face
                faceUV[1] = new Vector4(0.0, 0.0, 0.4, 1.0); //front face
                faceUV[2] = new Vector4(0.4, 0, 0.6, 1.0); //right side
                faceUV[3] = new Vector4(0.4, 0, 0.6, 1.0); //left side
            }
            else {
                boxMat.diffuseTexture = new Texture("https://assets.babylonjs.com/environments/cubehouse.png", scene)

                faceUV[0] = new Vector4(0.5, 0.0, 0.75, 1.0); //rear face
                faceUV[1] = new Vector4(0.0, 0.0, 0.25, 1.0); //front face
                faceUV[2] = new Vector4(0.25, 0, 0.5, 1.0); //right side
                faceUV[3] = new Vector4(0.75, 0, 1.0, 1.0); //left side
            }

            const box = MeshBuilder.CreateBox("box", { width: width, faceUV: faceUV, wrap: true })
            box.material = boxMat;
            box.position.y = 0.5;

            return box;
        }

        const buildRoof = (width: number) => {
            const roof = MeshBuilder.CreateCylinder("roof", { diameter: 1.3, height: 1.2, tessellation: 3 })
            roof.scaling.x = 0.75;
            roof.scaling.y = width;
            roof.rotation.z = Math.PI / 2;
            roof.position.y = 1.22

            const roofMat = new StandardMaterial("roofMat");
            roofMat.diffuseTexture = new Texture("https://assets.babylonjs.com/environments/roof.jpg", scene)
            roof.material = roofMat;

            return roof;
        }


        const buildHouse = (width: number) => {
            const box = buildBox(width)
            const roof = buildRoof(width);

            const house = Mesh.MergeMeshes([box, roof], true, false, null, false, true)

            return house
        }

        const buildGround = (width: number, height: number) => {
            const ground = MeshBuilder.CreateGround("ground", { width: width, height: height }, scene);

            const groundMat = new StandardMaterial("groundMat")
            groundMat.diffuseColor = Color3.Green()
            ground.material = groundMat

            return ground
        }

        const buildCar = () => {
            
            //base
            const outline = [
                new Vector3(-0.3, 0, -0.1),
                new Vector3(0.2, 0, -0.1),
            ]

            //curved front
            for (let i = 0; i < 20; i++) {
                outline.push(new Vector3(0.2 * Math.cos(i * Math.PI / 40), 0, 0.2 * Math.sin(i * Math.PI / 40) - 0.1));
            }

            //top
            outline.push(new Vector3(0, 0, 0.1));
            outline.push(new Vector3(-0.3, 0, 0.1));

            //car face UVs
            const faceUV = [];
            faceUV[0] = new Vector4(0, 0.5, 0.38, 1);
            faceUV[1] = new Vector4(0, 0, 1, 0.5);
            faceUV[2] = new Vector4(0.38, 1, 0, 0.5);

            //car material
            const carMat = new StandardMaterial("carMat");
            carMat.diffuseTexture = new Texture("https://assets.babylonjs.com/environments/car.png");

            const car = MeshBuilder.ExtrudePolygon("car", {shape: outline, depth: 0.2, faceUV : faceUV, wrap : true}, scene, earcut);
            car.position.y = 0.2
            car.material = carMat

            //wheel face UVs
            const wheelUV = [];
            wheelUV[0] = new Vector4(0, 0, 1, 1);
            wheelUV[1] = new Vector4(0, 0.5, 0, 0.5);
            wheelUV[2] = new Vector4(0, 0, 1, 1);

            //wheel material
            const wheelMat = new StandardMaterial("wheelMat");
            wheelMat.diffuseTexture = new Texture("https://assets.babylonjs.com/environments/wheel.png");

            //wheel Animation
            const wheelAnim = new Animation("wheelAnimation", "rotation.y", 30, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CYCLE)

            const wheelKeys = [];
    
            wheelKeys.push({frame : 0, value : 0});
            wheelKeys.push({frame : 30, value : 2 * Math.PI})
    
            wheelAnim.setKeys(wheelKeys)
            
            const wheelRB = MeshBuilder.CreateCylinder("wheelRB", {diameter: 0.125, height: 0.05, faceUV : wheelUV})
            wheelRB.parent = car;
            wheelRB.position.z = -0.1;
            wheelRB.position.x = -0.2;
            wheelRB.position.y = 0.035;
            wheelRB.material = wheelMat

            wheelRB.animations.push(wheelAnim)
            scene.beginAnimation(wheelRB, 0, 30, true)

            const wheelRF = wheelRB.clone("wheelRF");
            wheelRF.position.x = 0.1;
            wheelRF.material = wheelMat

            wheelRF.animations.push(wheelAnim)
            scene.beginAnimation(wheelRF, 0, 30, true);

            const wheelLB = wheelRB.clone("wheelLB");
            wheelLB.position.y = -0.2 - 0.035;
            wheelLB.material = wheelMat

            wheelLB.animations.push(wheelAnim)
            scene.beginAnimation(wheelLB, 0, 30 ,true)

            const wheelLF = wheelRF.clone("wheelLF");
            wheelLF.position.y = -0.2 - 0.035;
            wheelLF.material = wheelMat

            wheelLF.animations.push(wheelAnim)
            scene.beginAnimation(wheelLF, 0, 30 ,true)

            const animCar = new Animation("carAnimation", "position.x", 30, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CYCLE);
            const carKeys = [];

            carKeys.push({
                frame: 0,
                value: -4
            });
            
            carKeys.push({
                frame: 150,
                value: 4
            });
            
            carKeys.push({
                frame: 210,
                value: 4
            });
            animCar.setKeys(carKeys);

            car.animations.push(animCar);
            scene.beginAnimation(car, 0, 210, true)

            return car;
        }

        // initialize babylon scene and engine
        var engine = new Engine(canvas, true);
        var scene = new Scene(engine);

        const camera = new ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 2.5, 10, new Vector3(0, 0, 0));
        camera.setTarget(Vector3.Zero())
        camera.attachControl(canvas, true);

        const light = new HemisphericLight("light", new Vector3(1, 1, 0), scene);

        const ground = buildGround(15, 16);

        const detached_house = buildHouse(1)
        detached_house.rotation.y = -Math.PI / 16;
        detached_house.position.x = -6.8;
        detached_house.position.z = 2.5;

        const semi_house = buildHouse(2)
        semi_house.rotation.y = -   Math.PI / 16
        semi_house.position.x = -4.5;
        semi_house.position.z = 3

        const places = []; //each entry is an array [house type, rotation, x, z]
        places.push([1, -Math.PI / 16, -6.8, 2.5]);
        places.push([2, -Math.PI / 16, -4.5, 3]);
        places.push([2, -Math.PI / 16, -1.5, 4]);
        places.push([2, -Math.PI / 3, 1.5, 6]);
        places.push([2, 15 * Math.PI / 16, -6.4, -1.5]);
        places.push([1, 15 * Math.PI / 16, -4.1, -1]);
        places.push([2, 15 * Math.PI / 16, -2.1, -0.5]);
        places.push([1, 5 * Math.PI / 4, 0, -1]);
        places.push([1, Math.PI + Math.PI / 2.5, 0.5, -3]);
        places.push([2, Math.PI + Math.PI / 2.1, 0.75, -5]);
        places.push([1, Math.PI + Math.PI / 2.25, 0.75, -7]);
        places.push([2, Math.PI / 1.9, 4.75, -1]);
        places.push([1, Math.PI / 1.95, 4.5, -3]);
        places.push([2, Math.PI / 1.9, 4.75, -5]);
        places.push([1, Math.PI / 1.9, 4.75, -7]);
        places.push([2, -Math.PI / 3, 5.25, 2]);
        places.push([1, -Math.PI / 3, 6, 4]);

        const houses = [];

        for (let i = 0; i < places.length; ++i) {
            if (places[i][0] == 1) {
                houses[i] = detached_house.createInstance("house" + i);
            }
            else {
                houses[i] = semi_house.createInstance("house" + i);
            }

            houses[i].rotation.y = places[i][1]
            houses[i].position.x = places[i][2]
            houses[i].position.z = places[i][3]
        }

        const car = buildCar();
        car.rotation.x = -Math.PI / 2;


        // hide/show the Inspector
        window.addEventListener("keydown", (ev) => {
            // Shift+Ctrl+Alt+I
            if (ev.shiftKey && ev.ctrlKey && ev.altKey && ev.key === 'i') {
                if (scene.debugLayer.isVisible()) {
                    scene.debugLayer.hide();
                } else {
                    scene.debugLayer.show();
                }
            }
        });

        // run the main render loop
        engine.runRenderLoop(() => {
            scene.render();
        });
    }
}
new App();