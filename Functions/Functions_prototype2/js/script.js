/**
 * Hover over light bulb
 * Parsa Fard
 * 
 * This prototype is a light bulb that turns on when mouse hovers over it. 
 */

"use strict";

let bulb = {
    x:200,
    y:200, 
    size: 100
}; 

/**
 * Creates the canvas
*/
function setup() {
    createCanvas(500,500); 

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(30); 

    if(isMouseOver(bulb)) {
        fill(255,220,0); //on
    } else { 
        fill(150); //off
    }

}