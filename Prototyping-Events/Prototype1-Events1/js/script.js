/**
 * Events Prototype 1
 * Parsa Fard
 * 
 * 
 */

"use strict";

//penguin size
const penguinHeight = 140; 
const penguinWidth = 90; 

/** 
 * Setup Creates Canvas and background
*/
function setup() {
    createCanvas(500,500); 

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(200,240,300); 

    drawPenguin(); 

}

function drawPenguin() {
    push(); 
    noStroke(); 
    fill(0); 
    rect(250 - penguinWidth/2,300,penguinWidth, penguinHeight);
    pop(); 
}