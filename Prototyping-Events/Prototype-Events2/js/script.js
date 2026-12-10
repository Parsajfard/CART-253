/**
 * Event Prototype 2
 * Parsa Fard
 * 
 * Prototype is a drawing tool with circles that changes colours based off 
 * of keys pressed. R, G, B.

"use strict";


let circleColour = "red";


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

    textIndicator(); 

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

function textIndicator() {
    text("circle colour is: " + circleColour,20,30);
}