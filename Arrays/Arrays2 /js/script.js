/**
 * Jar full of flies
 * Parsa 
 * 
 * buzzing fly prototype. every click adds a new fly. 
 */

"use strict";

let jar = {
    x: 150, 
    y:120, 
    w:200, 
    h:260
}; 
let flies = []; 

/**
 * Creates canvas
*/
function setup() {
    createCanvas(500,500); 
    flies.push({x:250,y:250}); 
}


/**
 * function draws jar, lid and fly 
*/
function draw() {
    background(230); 

    //jar
    noFill(); 
    rect(jar.x, jar.y, jar.w, jar.h,50); 

    //lid 
    push(); 
    fill(100); 
    rect(jar.x, jar.y-30, jar.w, jar.h/8,50); 

    for (let fly of flies) {
        fly.x = constrain(fly.x + random(-5,5), jar.x+5, jar.x+ jar.w - 5);
        fly.y = constrain(fly.y + random(-5,5), jar.y + 5, jar.y + jar.h -5); 
        push(); 
        noStroke(); 
        circle(fly.x, fly.y, 20);  
        pop(); 
    }
}
//creates new fly with each click
function mousePressed() { 
    flies.push({x:jar.x + jar.w/2, y: jar.y + jar.h/2})
}