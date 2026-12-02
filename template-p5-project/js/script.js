/**
 * Final Prototype
 * Parsa Fard
 * 
 * Final Prototype
 */

"use strict";

let vid;
let flashOn = false; 
const threshold = 60; 

let lightX = 330; 
let lightY = 400; 
const size = 50; 

let lights = [];
let next = 0; 

/**
 * Setup creates canvas
*/
function setup() {
    createCanvas(1280, 720);
    pixelDensity(1); 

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

    const ratio = vid.elt.videoWidth / vid.elt.videoHeight || 16/9;
    let w = width * scale; 
    let h = w/ratio; 

    image(vid, (width - w)/2, (height - h) / 2, w, h);

    for (let light of lights) {
        let area = get(lightX - size / 2, lightY - size / 2, size, size);
        area.resize(1, 1);
        let c = area.get(0, 0);
        let brightness = (c[0] + c[1] + c[2]) / 3;
        flashOn = brightness > threshold; 
    }

    //marker
    for (let i = 0; i < lights.lenght; i++) {
    noFill(255); 
    strokeWeight(0.5); 
    stroke(lights[i].flashOn ? color(255, 179, 71): color(100));
    circle(lights[i].x,light[i].y, size,); 
    
    text(round(brightness),20,30);
    fill(255); 
    text(i+1,lights[i].x-4, lights[i].y +5); 
    }

}

function keyPressed() { 
    if (vid.elt.paused) vid.elt.play(); 
    else vid.elt.pause(); 
}

function mousePressed() {
    lightX = mouseX; 
    lightY = mouseY; 
}