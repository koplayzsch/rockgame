var shipX = 100
var shipY = 100
var speed = 15
var rockX = 200
var rockY = 200
var health = 100
var rockBox = 100
var rSpeedX = 12
var rSpeedY = 10
var iFrames = 100

var coinX = 300
var coinY = 400
var coins = 0
var deaths = 0
 
var gameOver = 0

//let img;
let dwayne;
function preload() {
	//img = loadImage('https://deckard.openprocessing.org/user546376/visual2719056/hc9b519355e7b11335867ba0da1c17ae9/image.jpg')
	dwayne = loadImage('https://deckard.openprocessing.org/user546376/visual2719056/hc9b519355e7b11335867ba0da1c17ae9/therock.png')
}

function setup() {
	print("[✓] Loading vars")
	createCanvas(windowWidth, windowHeight);
	//background(100);
	coinX = random(0, windowWidth)
	coinY = random(0, windowHeight)
	print("[✓] Loading setup")
}

function draw() {
	//image(img, 0, 0);
	background(50, 50, 150);
	
	// In-game HUD
	textSize(50);
	fill(46, 139, 87);
	text("♥" + health, 50, 50);
	
	fill(255, 253, 55)
	text("⬤" + coins, 50, 110)
	
		fill(255, 255, 255)
	text("☠" + deaths, 50, 160)
	
	fill(255, 255, 0);
	ellipse(coinX, coinY, 30, 30);

// Deaths
	if (gameOver > 0) {
		fill(220, 0, 0)
		textSize(100)
		text("Game Over", 600, 300)
		coins = 0
		health = 100
		gameOver -=1
	}
	
	if (health < 1) {
		print("YOU ARE DEAD. (" + coins + ")")
		health = 100
		gameOver = 200
		deaths +=1
	}
	
	// drawing ship/iframes changes 
	if (iFrames % 10 < 5) {
		fill(100, 150, 20)
		circle(shipX, shipY, 100)
		triangle(shipX-20, shipY-40, shipX+60, shipY-40, shipX-20, shipY-40)
	}
	
	
	// Ship movement
	
	// LEFT ←
	if (keyIsDown(65)) {
		//print("Going LEFT")
		shipX = shipX -speed
	}
	// RIGHT →
	if (keyIsDown(68)) {
		//print("Going RIGHT") 
		shipX = shipX +speed
	}
	// UP ↑
	if (keyIsDown(87)) {
		//print("Going UP")
		shipY = shipY -speed
	}
	// DOWN ↓
	if (keyIsDown(83)) {
		//print("Going DOWN")
		shipY = shipY +speed
	}
	
	if (keyIsDown(32)) {
		health = health +1
	}
	if (keyIsDown(120)) {
		coins = coins+1
	}
	// Border Collision Detection
	if (shipX < 0) {
		shipX = 0
	}
	if (shipY < 0) {
		shipY = 0
	}
	if (shipX > windowWidth) {
		shipX = windowWidth
	}
	if (shipY > windowHeight) {
		shipY = windowHeight
	}
	

	fill(250, 128, 114)
	image(dwayne, rockX-100, rockY-100, 200, 200)
	//circle(rockX, rockY, 150)
	if (gameOver == 0) {
	rockX = rockX + rSpeedX
	rockY += rSpeedY
	}
	
	if (rockY < 0) {
		rSpeedY *= -1
	}
	if (rockY > windowHeight) {
		rSpeedY *= -1
	}
	if (rockX < 0) {
		rSpeedX *= -1
	}
	if (rockX > windowWidth) {
		rSpeedX *= -1
	}
	//print(iFrames)
	if (iFrames > 0) {
		iFrames = iFrames -1
	}
	// collision detection
	var hit = collideCircleCircle(shipX, shipY, 100, rockX, rockY, 150)
	//print(hit)
	
	var hitCoin = collideCircleCircle(shipX, shipY, 100, coinX, coinY, 50)
	
	if (hitCoin == true) {
		coinX = random(0, windowWidth)
		coinY = random(0, windowHeight)
		coins +=1
		//print(coins)
	}
	if (hit == true & iFrames == 0) {
		shipX = 100
		shipY = 100
		health = health-35
		iFrames = 100
	}
}
