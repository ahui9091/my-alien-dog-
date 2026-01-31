function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(100, 2, 2);
  // background(red, green, blue);
  fill("yellow") 
  //sun
  circle(0,0,200)
  fill("blue")
  //body, legs, head
  ellipse(250,200,200,90);
  circle(150,200,125);
  rect(200,240,20,50);
  rect(290,240,20,50);
  fill("red")
  //eyes, ears
  ellipse(90,190,30,50);
  ellipse(210,190,30,50);
  circle(120,200,20);
  circle(160,200,20);
  fill("red");
  //nose, tail
  triangle(160,220,140,250,120,220);
  rect(340,110,10,100);
}