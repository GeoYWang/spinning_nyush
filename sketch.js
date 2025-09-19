let img;
let angle = 0;
let Speed = 0.03;

function preload() {
  img = loadImage('NYU_Shanghai_logo.png');
}

function setup() {
  createCanvas(600, 600, WEBGL);
}

function draw() {
  background(235);
  
  let y = 40 * sin(frameCount * 0.06);
  
  let speed = Speed * (0.5 + abs(sin(angle))); 
  angle += speed;
  
  translate(0, y, 0);
  rotateY(angle);
  
  noStroke();
  texture(img);
  plane(300, 300); 
  
   push();
  translate(0, 200, 0);
  rotateX(HALF_PI);
  let shadowSize = map(y, -40, 40, 120, 60); 
  fill(200,200,200); 
  noStroke();
  ellipse(0, 0, shadowSize * 3, shadowSize * 1.2); 
  pop();
}