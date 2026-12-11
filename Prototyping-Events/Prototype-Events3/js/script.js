/**
 * Events 3
 * Parsa Fard
 * 
 * This is a slingshot ball game
 */

"use strict";

const startX = 100; 
const startY = 350; 

let ballX = startX; 
let ballY= startY; 

let speedX = 0; 
let speedY = 0; 
let dragging = false; 
let flying = false; 

/**
 * Setup creates canvas
*/
function setup() {
    createCanvas(500,500); 
}


/**
 * Draw calls function
*/
function draw() {
    background(230); 

    drawBall(); 
    drawSlingShot(); 

    text("pull back ball with mouse and release to launch", 20,30); 

}

function drawBall() { 

    //ball dragging 
    if (dragging) { 
        ballX = mouseX; 
        ballY = mouseY; 
    }
    push(); 
    noStroke(); 
    fill(255,0,0); 
    circle(ballX, ballY, 30); 
    pop(); 

    //if flying is true, ball moves
    if (flying) {
        speedY +=0.3; 
        ballX +=speedX; 
        ballY += speedY; 

        //resets ball to start if it exits the frame
        if (ballX > width || ballX < 0 || ballY > height) { 
            ballX = startX; 
            ballY = startY; 
            flying = false; 
        }
    }
}

function drawSlingShot() { 
    //band
    push(); 
    stroke(120,70,20); 
    strokeWeight(4); 
    line(startX, startY, ballX, ballY); 
    pop(); 

    //post
    push(); 
    stroke(120,70,20); 
    strokeWeight(8); 
    line(startX, startY, startX, height); 
    pop(); 
}
//allow ball to move if mouse is pressed and ball not flying
function mousePressed() {
    if (!flying && dist(mouseX, mouseY, ballX, ballY)< 15) {
        dragging = true; 
    }
}

function mouseReleased() {
    if (dragging) {
        dragging = false; 
        flying = true; 
        speedX = (startX- ballX) * 0.15; 
        speedY = (startY- ballY) * 0.15; 
    }
}