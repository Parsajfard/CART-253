/**
 * Events Prototype 1
 * Parsa Fard
 * 
 * 
 */

"use strict";

//penguin size
let penguinX = 250; 
let penguinY = 300; 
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

    //body
    push(); 
    noStroke(); 
    fill(0); 
    rect(penguinX - penguinWidth/2,penguinY,penguinWidth, penguinHeight,40);
    pop(); 

    //face
    push(); 
    fill(255); 
    circle(penguinX, penguinY+45, 70,40);
    pop(); 

    //eyes 
    push(); 
    fill(0); 
    circle(penguinX-15, penguinY+40, 15); 
    circle(penguinX+15, penguinY+40, 15); 
    pop(); 

}