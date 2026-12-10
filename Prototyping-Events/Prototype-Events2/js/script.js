/**
 * Event Prototype 2
 * Parsa Fard
 * 
 * Prototype is a drawing tool with circles that changes colours based off 
 * of keys pressed. R, G, B.

"use strict";

/**
 * Setup creates Canvas and background
*/
function setup() {
    createCanvas(500,500); 
    background(230); 

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {

}
//Places a circle where mouse is pressed
function mousePressed() {
    push(); 
    noStroke(); 
    fill(circleColour); 
    circle(mouseX, mouseY, 50); 
    pop(); 
}