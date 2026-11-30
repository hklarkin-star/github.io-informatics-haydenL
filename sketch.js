let x = 0;
let y=200;
let speedX = 1; // new variable to control the speed on the x axis
let sppedY=1;
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  circle(x, y, 50); // x variable controls circle position
  x = x + speedX; // add the speedX variable to the x position
  y= y+speedY
  if (x > width || x < 0) // if we hit the border, reverse direction
  {
    speedX = speedX * -1;
  }
    if (y > height || y < 0)
{  speedY=speedY * -1; }

}
