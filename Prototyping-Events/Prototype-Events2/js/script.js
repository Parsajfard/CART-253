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

//standard circle colour
let circleColour = "red";

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
colourIndicator(); 

text("type r, g, or b to change circle colour, then press on canvas", 100,450);
}

//Places a circle where mouse is pressed
function mousePressed() {
    push(); 
    noStroke(); 
    fill(circleColour); 
    circle(mouseX, mouseY, 50); 
    pop(); 
}

function keyPressed() {
    if (key === "r") {
        circleColour = "red"; 
    } else if (key === "g") {
        circleColour = "green" ; 
    } else if (key === "b") {
        circleColour= "blue";
    }
}

function colourIndicator() {

    push(); 
    noStroke(); 
    fill(230); 
    rect(0,0,220,35); 
    pop(); 

    if (circleColour === "red") {
        text("circle colour is: red ",20,20); 
    } else if (circleColour === "green") {
        text("circle colour is: green ",20,20); 
    } else if (circleColour === "blue") {
        text("circle colour is: blue ", 20,20 )
    }
    
}