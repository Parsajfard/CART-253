/**
 * Hover over light bulb
 * Parsa Fard
 * 
 * This prototype is a light bulb that turns on when mouse hovers over it. 
 */

"use strict";

let bulb = {
    x:250,
    y:200, 
    size: 100
}; 

let bulbHandle = { 
    x: 225,
    y:200
}

/**
 * Creates the canvas
*/
function setup() {
    createCanvas(500,500); 
}


/**
 * Function draws elements and check if mouse is over bulb
*/
function draw() {
    background(30); 

    //checks if mouse is over
    if(isMouseOver(bulb)) {
        fill(255,220,0); //on
    } else { 
        fill(150); //off
    }

    //draws bulb handle
    push(); 
    fill(80); 
    rect(bulbHandle.x, bulbHandle.y, 50,100); 
    pop(); 

    //draws bulb
    circle(bulb.x, bulb.y, bulb.size); 

}
//checks distance between mouse and bulb
function isMouseOver(b) { 
    return dist(mouseX, mouseY, b.x, b.y) < b.size/2; 
}