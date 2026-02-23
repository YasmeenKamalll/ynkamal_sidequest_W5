class Player {
  constructor(x, y, speed) {
    this.x = x;
    this.y = y;
    this.speed = speed;
  }

  updateInput() {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) this.x -= this.speed;
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) this.x += this.speed;
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) this.y -= this.speed;
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) this.y += this.speed;
  }

  draw() {
    push();
    translate(this.x, this.y);
    rectMode(CENTER);

    // body
    fill(240);
    rect(0, 0, 20, 30, 5);

    // helmet
    fill(180, 220, 255);
    ellipse(0, -20, 22);

    pop();
  }
}
