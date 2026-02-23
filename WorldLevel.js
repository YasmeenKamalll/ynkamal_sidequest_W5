class WorldLevel {
  constructor(data) {
    this.w = 5000;
    this.h = 2000;

    this.planets = [
      {
        name: "Mercury",
        x: 600,
        y: 800,
        size: 80,
        color: [180, 180, 170],
        fact: "This is Mercury. It is the closest planet to the Sun and has extreme temperatures.",
      },

      {
        name: "Venus",
        x: 1200,
        y: 1000,
        size: 120,
        color: [220, 180, 120],
        fact: "This is Venus. It is the hottest planet because of its thick atmosphere.",
      },

      {
        name: "Earth",
        x: 1800,
        y: 900,
        size: 130,
        color: [80, 140, 255],
        fact: "This is Earth. It is the only known planet that supports life.",
      },

      {
        name: "Mars",
        x: 2400,
        y: 1100,
        size: 100,
        color: [200, 80, 60],
        fact: "This is Mars. It is called the Red Planet because of iron oxide.",
      },

      {
        name: "Jupiter",
        x: 3200,
        y: 900,
        size: 220,
        color: [210, 160, 120],
        fact: "This is Jupiter. It is the largest planet and has the Great Red Spot storm.",
      },

      {
        name: "Saturn",
        x: 3900,
        y: 1000,
        size: 200,
        color: [220, 200, 140],
        fact: "This is Saturn. It is famous for its beautiful rings.",
      },

      {
        name: "Uranus",
        x: 4500,
        y: 800,
        size: 160,
        color: [150, 220, 220],
        fact: "This is Uranus. It rotates on its side unlike other planets.",
      },

      {
        name: "Neptune",
        x: 4800,
        y: 1100,
        size: 150,
        color: [70, 110, 255],
        fact: "This is Neptune. It is the farthest planet and has powerful winds.",
      },
    ];

    this.stars = [];
    for (let i = 0; i < 400; i++) {
      this.stars.push({
        x: random(this.w),
        y: random(this.h),
        size: random(1, 2),
      });
    }

    this.currentPlanet = null;
    this.currentFact = null;
  }

  drawBackground() {
    background(5, 8, 25);
  }

  drawWorld(player) {
    this.drawStars();
    this.drawPlanets(player);
  }

  drawStars() {
    noStroke();
    fill(255);
    for (let s of this.stars) {
      ellipse(s.x, s.y, s.size);
    }
  }

  drawPlanets(player) {
    this.currentPlanet = null;
    this.currentFact = null;

    for (let p of this.planets) {
      let d = dist(player.x, player.y, p.x, p.y);

      fill(p.color);
      ellipse(p.x, p.y, p.size);

      if (d < p.size / 2 + 40) {
        this.currentPlanet = p.name;
        this.currentFact = p.fact;
      }
    }
  }

  drawHUD() {
    // TITLE
    fill(255);
    textAlign(CENTER);
    textSize(28);
    text("Interactive Solar System", width / 2, 40);

    // CONTROLS
    textSize(14);
    text("Move: WASD or Arrow Keys", width / 2, 65);

    // CHAT BOX
    if (this.currentPlanet) {
      let boxX = 20;
      let boxY = 100;
      let boxW = 280;
      let boxH = 130;

      fill(255, 255, 255, 235);
      noStroke();
      rect(boxX, boxY, boxW, boxH, 20);

      // speech tail
      triangle(
        boxX + boxW,
        boxY + 50,
        boxX + boxW + 20,
        boxY + 60,
        boxX + boxW,
        boxY + 70,
      );

      fill(30);
      textAlign(LEFT);
      textSize(16);
      text(this.currentPlanet, boxX + 20, boxY + 30);

      textSize(13);
      text(this.currentFact, boxX + 20, boxY + 55, boxW - 40);
    }
  }
}
