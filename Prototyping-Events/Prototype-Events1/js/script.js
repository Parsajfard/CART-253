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

let ground = 300; 
let jumpHeight= 100; 
let goingUp = false;
let goingDown = false;  


/** 
 * Setup Creates Canvas and background
*/
function setup() {
    createCanvas(500,500); 

}


/**
 * Draw creates background and calls functions
*/
function draw() {
    background(200,240,300); 

    drawPenguin(); 
    penguinJump(); 
    textPrompt(); 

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

    //beak 
    push(); 
    noStroke(); 
    fill(255,140,0); 
    triangle(penguinX-6, penguinY+50, penguinX+6, penguinY+50, penguinX, penguinY+70)
    pop(); 

    //text to indicate jump height
    text("Jump height: " + jumpHeight, 50, 50);
}

//function makes penguin go up if goingUp is true and go down if goingDown is true
function penguinJump() {
    if (goingUp) {
        penguinY -= 5; 
        if (penguinY <= ground - jumpHeight) {
            goingUp = false; 
            goingDown = true; 
        }
    } else if (goingDown) {
        penguinY += 5; 
        if (penguinY >=ground) {
            penguinY = ground; 
            goingDown = false; 
        }
    }
 }
//mousePressed makes penguin go up if its not already going up or down
 function mousePressed() {
    if (!goingUp && !goingDown) {
        goingUp = true; 
    }
 }

 //mouseWheel increases jump height 
 function mouseWheel(event) {
    if (event.delta < 0) {
        jumpHeight+=10; 
        if (jumpHeight > ground) {
            jumpHeight = ground; 
        }
    }
    return false; 
 }

 //text function to prompt user
 function textPrompt() { 
    text("Press mouse to jump, scroll mouse wheel to increase jump", 100, 470); 
 }
 


