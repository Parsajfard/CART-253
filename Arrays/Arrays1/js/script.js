/**
 * Interactive Rainbow!
 * Parsa Fard
 * 
 * Draw a stripe for every colour in the array
 */

"use strict";

let colours = ["red", "orange", "yellow", "green", "blue", "purple"];

/**
 * Creates canvas 
*/
function setup() {
    createCanvas(500,500); 
}


/**
 * Draw one stripe for each colour in the array
*/
function draw() {
    noStroke(); 
    for (let i = 0; i < colours.length; i ++) {
        fill(colours[i]); 
        rect(i* mouseX, 0,100,height); 
    }

}