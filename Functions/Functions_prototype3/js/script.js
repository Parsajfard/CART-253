/**
 * Sunset
 * Parsa Fard
 * 
 * The sun follows the mouse up and down, the sky gets darker. 
 */

"use strict";

let sun = {
    x: 250, 
    y:100, 
    size: 80
}; 

/**
* Creates the canvas 
*/
function setup() {
    createCanvas(500,500); 

    background(getSkyBrightness(sun)); 
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    sun.y = mouseY; 

    background(getSkyBrightness(sun)); 

      //sun 
    noStroke(); 
    fill(255,200,0); 
    circle(sun.x, sun.y, sun.size); 
}

function getSkyBrightness(s) { 
    return map(s.y, 0, height, 255, 0); 
}