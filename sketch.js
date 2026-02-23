// Interactive Solar System
// GBDA302

const VIEW_W = 800;
const VIEW_H = 480;

let worldData;
let level;
let player;

let camX = 0;
let camY = 0;

function preload() {
  worldData = loadJSON("world.json");
}

function setup() {
  createCanvas(VIEW_W, VIEW_H);
  textFont("sans-serif");

  level = new WorldLevel(worldData);

  const start = worldData.playerStart ?? { x: 500, y: 900, speed: 2 };
  player = new Player(start.x, start.y, start.speed);
}

function draw() {
  // ---- UPDATE PLAYER ----
  player.updateInput();

  player.x = constrain(player.x, 0, level.w);
  player.y = constrain(player.y, 0, level.h);

  // ---- CAMERA FOLLOW (smooth) ----
  const maxCamX = max(0, level.w - width);
  const maxCamY = max(0, level.h - height);

  camX = lerp(camX, player.x - width / 2, 0.05);
  camY = lerp(camY, player.y - height / 2, 0.05);

  camX = constrain(camX, 0, maxCamX);
  camY = constrain(camY, 0, maxCamY);

  // ---- DRAW ----
  level.drawBackground();

  push();
  translate(-camX, -camY);

  level.drawWorld(player);
  player.draw();

  pop();

  level.drawHUD();
}

function keyPressed() {
  if (key === "r" || key === "R") {
    const start = worldData.playerStart ?? { x: 500, y: 900, speed: 2 };
    player = new Player(start.x, start.y, start.speed);
  }
}
