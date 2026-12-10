/**
 * Events 3
 * Parsa Fard
 * 
 * This is a slingshot ball game
 */

"use strict";

let ballX = 100; 
let ballY= 250; 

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

}

function drawBall() { 
    push(); 
    noStroke(); 
    fill(255,0,0); 
    circle(ballX, ballY, 30); 
    pop(); 
}