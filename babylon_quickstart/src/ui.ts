import {
  Rectangle,
  AdvancedDynamicTexture,
  Button,
  Image,
  TextBlock,
  Control,
} from "@babylonjs/gui";
import {canvas} from "./scene"
var advancedTexture: AdvancedDynamicTexture;

export const makeHomeUI = (image1: Image, playBtn: Button) => {
  var advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI("UI");

  // var image = new Image("home_logo", "assets/home_logo.png")

  image1.height = `${canvas.width / 3}px`;
  image1.width = `${canvas.width / 3 + 250}px`;
  image1.top = "2%"

  playBtn.width = `${canvas.width / 3.5}px`;
  playBtn.height = `${canvas.width / 3.5}px`;
  playBtn.top = "20%";

  // advancedTexture.addControl(image);
  advancedTexture.addControl(image1);
  advancedTexture.addControl(playBtn);

  // var button = Button.CreateSimpleButton("btn", "PLAY")
  // button.background = "green";
  // button.color = "white"
  // button.width = "150px"
  // button.height = "40px"

  console.log(advancedTexture);

  // advancedTexture.addControl(button)

  return advancedTexture;
};

export const makeGameUI = (backBtn : Button) => {
  advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI("Game");

  // var pointer = new Image("helper", "assets/pointer.png");

  // pointer.width = "150px";
  // pointer.height = "150px";

  // pointer.animations = [];

  // var animationHideText = new Animation("myAnimation", "alpha", 30, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CONSTANT);

  // var keys = [];

  //   keys.push({
  //       frame: 0,
  //       value: 1
  //   });

  //   keys.push({
  //       frame: 30,
  //       value: 0
  //   });

  //   animationHideText.setKeys(keys);

  //   pointer.animations.push(animationHideText);

  // advancedTexture.addControl(pointer);

  // scene.beginAnimation(pointer, 0, 400, true)

  advancedTexture.addControl(backBtn);

  backBtn.isEnabled = true;

  var scoreText = new TextBlock("scoreText", "HITS : 0");
  scoreText.color = "white";
  scoreText.width = 1;

  var timerText = new TextBlock("timerText", "00 : 20");
  timerText.color = "white";
  timerText.width = 1;

  var rect1 = createRectangle();
  rect1.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_LEFT;
  rect1.addControl(scoreText);

  var rect2 = createRectangle();
  rect2.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_RIGHT;
  rect2.addControl(timerText);

  return [scoreText, timerText];
};

export const makeGameOverPopUp = (
  score: number,
  high: number,
  restartBtn: Button,
  PopUp: Image
) => {
  var advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI("GameOver");

  restartBtn.color = "transparent";

  PopUp.height = `${canvas.width / 0.9}px`;
  PopUp.width = `${canvas.width / 0.9}px`

  // PopUp.autoScale = true;

  console.log(PopUp.scaleX, PopUp.scaleY, "popup scale");
  

  var scoreText = new TextBlock("score", `SCORE : ${score}`);
  scoreText.fontSize = 30;

  var highScoreText = new TextBlock("highscore", `HIGH SCORE : ${high}`);
  highScoreText.fontSize = 30;
  highScoreText.paddingTop = 80;

  restartBtn.width = `${canvas.width / 4}px`;
  restartBtn.height = `${canvas.width / 4}px`;
  restartBtn.top = "30%";

  advancedTexture.addControl(PopUp);
  advancedTexture.addControl(scoreText);
  advancedTexture.addControl(highScoreText);
  advancedTexture.addControl(restartBtn);

  return advancedTexture;
};

export const levelScreen = (levelsArray : Button[]) => {
  var advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI("LevelScreen");

  var BG = new Image("bg", "assets/black_screen.png");
  BG.alpha = 0.5;
  advancedTexture.addControl(BG);

  for(let i=0; i<2; ++i) {
    advancedTexture.addControl(levelsArray[i]);
  }


  return advancedTexture;
};

var createRectangle = function () {
  var rect1 = new Rectangle("score");
  rect1.width = 0.3;
  rect1.height = 0.04;
  rect1.color = "Orange";
  rect1.thickness = 3;
  rect1.background = "green";
  advancedTexture.addControl(rect1);
  rect1.verticalAlignment = Control.VERTICAL_ALIGNMENT_TOP;
  return rect1;
};
