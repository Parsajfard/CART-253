/**
 * Christmas Tree!!
 * Parsa Fard
 * 
 * A christmas tree decorated with an array of ornaments. 
 */

"use strict";

let ornaments = []; 

/**
Creates canvas
*/
function setup() {
    createCanvas(500,500); 
}


/**
 * draws background, tree and ornaments
*/
function draw() {
    background(20,30,60); 
    noStroke(); 

    //trunk 
    push(); 
    fill(100,60,30); 
    rect(225,400,50,60); 
    pop(); 

    //tree
    push(); 
    fill(30,130,60); 
    triangle(250,80,100,400,400,400); 
    pop(); 

    //ornaments
    push(); 
    fill("red"); 
    for (let ornament of ornaments) {
        circle(ornament.x, ornament.y, 20); 
    }
    pop(); 

    push(); 
    fill(250); 
    text("press on tree to generate ornaments",20,20); 
    pop(); 

}

//mouse pressed assigned ornament x and y to mouse x and y
function mousePressed() {
    ornaments.push({x:mouseX,y:mouseY}); 
}