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
};

/**
 * Setup creates canvas 
*/
function setup() {
    createCanvas(400,400); 
}


/**
 * Draw calls functions and assigns object variables to fly drawing
*/
function draw() {
    background(230);

    drawJar(jar); 

    fly = moveFly(fly,jar);
    fill(0); 
    circle(fly.x, fly.y, 10); 
}

//draw jar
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

//create new random fly coordinates 
function moveFly(f,j) {
    let x = constrain(f.x + random(-5,5), j.x + 5, j.x + j.w - 5); 
    let y = constrain(f.y + random(-5,5), j.y + 5, j.y + j.h - 5); 
    return {x:x, y:y}; 
}