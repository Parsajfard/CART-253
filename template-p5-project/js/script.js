/**
 * Final Prototype
 * Parsa Fard
 * 
 * Final Prototype
 */

"use strict";

let video;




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
    vid.elt.setAttribute('playsinline','');
}
/**
 * 
*/
function draw() {
    background(0); 

    //fits video in canvas
    const ratio = video.elt.videoWidth / video.elt.videoHeight || 16/9;
    let w = width
    let h = w/ratio; 
    if (h > height) {
        h = height; 
        w = h * ratio; 
    }




    image(video, (width - w)/2, (height - h) / 2, w, h);
}

function mousePressed() { 
    if (vid.elt.paused) vid.elt.play(); 
    else vid.elt.pause(); 
}
