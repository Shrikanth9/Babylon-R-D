import { TextBlock } from "@babylonjs/gui";

export const createText = (text : string) => {
    var text1 = new TextBlock();
    text1.text = text;
    text1.color = "white";
    text1.fontSize = 20;

    return text1;
}