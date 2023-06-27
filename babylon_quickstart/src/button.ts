import {scene} from "./scene"
import {AdvancedDynamicTexture, Button, Control} from "@babylonjs/gui"


export const createButton = () => {

    var button = Button.CreateSimpleButton("but", "BOWL");
    button.width = 0.2;
    button.height = "40px";
    button.color = "white";
    button.background = "green";
    button.verticalAlignment = Control.VERTICAL_ALIGNMENT_CENTER


    
    return button;
}