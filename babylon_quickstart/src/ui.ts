import { Color3 } from "@babylonjs/core";
import { scene } from "./scene";
import { AdvancedDynamicTexture, Button, Image, TextBlock, Control, Rectangle} from "@babylonjs/gui";


var advancedTexture : AdvancedDynamicTexture

export const makeHomeUI = () => {
  var advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI("UI");

  // var image = new Image("home_logo", "assets/home_logo.png")
  var image1 = new Image("logo", "assets/logo.png");
  var playBtn = Button.CreateImageOnlyButton("play", "assets/play.png");

  image1.width = "399px";
  image1.height = "150px";

  playBtn.width = "120px";
  playBtn.height = "120px"
  playBtn.top = "20%"
  
  // advancedTexture.addControl(image);
  advancedTexture.addControl(image1);
  advancedTexture.addControl(playBtn)

  // var button = Button.CreateSimpleButton("btn", "PLAY")
  // button.background = "green";
  // button.color = "white"
  // button.width = "150px"
  // button.height = "40px"

  console.log(advancedTexture);
  

  // advancedTexture.addControl(button)

  return advancedTexture;


}

export const makeGameUI = () => {
   
  advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI("UI");

  var scoreText = new TextBlock("scoreText", "HITS : 0");

  scoreText.color = "white";
  scoreText.fontSize = "100%"

  var rect1 = createRectangle();
  rect1.addControl(scoreText);

  rect1.verticalAlignment = Control.VERTICAL_ALIGNMENT_TOP
  rect1.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_CENTER

  return advancedTexture;
}


var createRectangle = function() {
  var rect1 = new Rectangle("score");
  rect1.width = 0.2;
  rect1.height = "40px";
  rect1.cornerRadius = 20;
  rect1.color = "Orange";
  rect1.thickness = 4;
  rect1.background = "green";
  advancedTexture.addControl(rect1);    
  return rect1;
}
