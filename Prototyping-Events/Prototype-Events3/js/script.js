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

/**
 * Setup creates canvas
*/
function setup() {
    createCanvas(500,500); 
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(230); 

    drawBall(); 
    drawSlingShot(); 

}

function drawBall() { 
    push(); 
    noStroke(); 
    fill(255,0,0); 
    circle(ballX, ballY, 30); 
    pop(); 
}

function drawSlingShot() { 
    psuh(); 
    stroke(120,70,20); 
    strokeWeight(4); 
    line(startX, startY, ballX, ballY); 
    pop(); 
}