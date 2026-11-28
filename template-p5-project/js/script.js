/**
 * Final Prototype
 * Parsa Fard
 * 
 * Final Prototype
 */

"use strict";

let vid;
let flashOn = false; 
const threshold = 150; 

let lightX = 330; 
let lightY = 400; 

/**
 * Setup creates canvas
*/
function setup() {
    createCanvas(windowWidth, windowHeight);

    //creates the file uploaded to the sketch
    vid = createVideo(['/assets/images/IMG_3576.mp4']);
    vid.hide(); 

    //mute video
    vid.elt.muted = true;
    vid.elt.loop = true; 
    vid.elt.setAttribute('playsinline','');
}
/**
 * 
*/
function draw() {
    background(15); 

    const scale = 0.6;

    //fits video in canvas
    const ratio = vid.elt.videoWidth / vid.elt.videoHeight || 16/9;
    let w = width * scale; 
    let h = w/ratio; 
    if (h > height * scale) {
        h = height * scale; 
        w = h * ratio; 
    }

    image(vid, (width - w)/2, (height - h) / 2, w, h);

    //read pixel under mouse

    let c = get(lightX, lightY); 
    let brightness = (red(c) + green(c) + blue(c)) /3; 

    flashOn = brightness > threshold; 

    //marker
    noFill(); 
    strokeWeight(2); 
    stroke(flashOn ? color(255, 179, 71): color(120));
    circle((lightX-15),(lightY-15), 30); 

    text(round(brightness),20,30);

}

function mousePressed() { 
    if (vid.elt.paused) vid.elt.play(); 
    else vid.elt.pause(); 
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

function keyPressed() {
    console.log(mouseX, mouseY); 
}

