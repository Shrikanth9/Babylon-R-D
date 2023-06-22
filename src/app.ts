import "@babylonjs/core/Debug/debugLayer";
import "@babylonjs/inspector";
import "@babylonjs/loaders/glTF";
import { Engine, Scene, Vector3, HemisphericLight, MeshBuilder, FreeCamera} from "@babylonjs/core";

class App {
    constructor() {
        // create the canvas html element and attach it to the webpage
        var canvas = document.createElement("canvas");
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.id = "gameCanvas";
        document.body.appendChild(canvas);

        // initialize babylon scene and engine
        var engine = new Engine(canvas, true);
        var scene = new Scene(engine);  

        var camera: FreeCamera = new FreeCamera("Camera", new Vector3(0, 5, -10), scene);
        camera.setTarget(Vector3.Zero())
        camera.attachControl(canvas, true);

        var light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);

        light.intensity = 0.7

        var sphere = MeshBuilder.CreateSphere("sphere", {diameter:2, segments:32}, scene);


        sphere.position.y = 1;

        var ground = MeshBuilder.CreateGround("ground", {width: 6, height : 6}, scene);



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