/**
 * Functions prototype 1: buzzing fly in a jar
 * Parsa Fard
 * 
 * A program that demonstrated JavaScript object paramaters 
*///
"use strict";

let jar = { 
    x: 100, 
    y: 80, 
    w: 200, 
    h: 260 
};
let fly = { 
    x: 200, 
    y: 200, 
    size: 6, 
    speed: 6 
};

/**
 * Setup creates canvas 
*/
function setup() {
    createCanvas(400,400); 
}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(230);

    drawJar(jar); 

}

function drawJar(j) {
    //jar
    noFill();
    stroke(80);
    strokeWeight(3);
    rect(j.x, j.y, j.w, j.h, 20);

    //lid
    fill(120); 
    noStroke(); 
    rect(j.x-10, j.y-20,j.w + 20,20,5)
}
