import { scene } from "./scene";
import { AdvancedDynamicTexture, Button, Image} from "@babylonjs/gui";


export const makeUI = () => {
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
