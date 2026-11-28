/**
 * Final Prototype
 * Parsa Fard
 * 
 * Final Prototype
 */

"use strict";

let video;
let videoTwo; 

/**
 * Setup creates canvas
*/
function setup() {
    createCanvas(windowWidth, windowHeight);

    //creates the file uploaded to the sketch
    video = createVideo(['/assets/images/IMG_3576.mp4']);
    vid.hide(); 

    //mute video
    vid.elt.muted = true 
    vid.elt.loop = true; 
}
/**
 * 
*/
function draw() {
    image(video, width, height);
}

function mousePressed() { 
    if (vid.elt.paused) vid.elt.play(); 
    else vid.elt.pause(); 
}
