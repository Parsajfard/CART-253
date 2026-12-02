/**
 * Final Prototype
 * Parsa Fard
 * 
 * Final Prototype
 */

"use strict";

let vid;
let flashOn = false; 
const threshold = 50; 

let started = false; 

let lightX = 330; 
let lightY = 400; 
const size = 50; 

let lights = [];
let next = 0; 

let circles = [];

//music notes 
const notes = [220, 261.63, 293.66, 329.63, 392, 440, 523.35, 587.33, 659.25, 783.99, 880, 1046.5]

/**
 * Setup creates canvas
*/
function setup() {
    createCanvas(1280, 720);
    pixelDensity(1); 

    for (let i = 0; i < 12; i++) {
        lights.push({
            x:100 + i * 40, 
            y: 50, flashOn: false,
            wasOn: false, 
            note: notes[i],
            osc: new p5.Oscillator('sine')
        });
        lights[i].osc.freq(lights[i].note);
        lights[i].osc.amp(0); 
        lights[i].osc.start(); 
    }
    console.log(lights[0].note, lights[11].note);


    //creates the file uploaded to the sketch
    vid = createVideo('assets/images/IMG_3576.mp4');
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

    if (!started) {
        push(); 
        fill(255);
        textSize(29); 
        text("press space bar to begin ", 480, 360); 
        pop();  
        return; 
    }

    const scale = 0.6;

    const ratio = vid.elt.videoWidth / vid.elt.videoHeight || 16/9;
    let w = width * scale; 
    let h = w/ratio; 

    image(vid, (width - w)/2, (height - h) / 2, w, h);

    for (let light of lights) {
        let area = get(light.x - size / 2, light.y - size / 2, size, size);
        area.resize(1, 1);
        let c = area.get(0, 0);
        let brightness = (c[0] + c[1] + c[2]) / 3;
        light.flashOn = brightness > threshold; 
        if (light.flashOn && !light.wasOn) {
            circles.push({x:0, y:height-40});
        }
        light.wasOn = light.flashOn; 
    }

    for (let light of lights) {
        if (light.flashOn) {
            light.osc.amp(0.08, 0.02); 
        } else {
            light.osc.amp(0,0.1); 
        }
    }

    //marker
    for (let i = 0; i < lights.length; i++) {
    noFill(255); 
    strokeWeight(0.5); 
    stroke(lights[i].flashOn ? color(255, 179, 71): color(100));
    circle(lights[i].x,lights[i].y, size,); 
    
    text(round(brightness),20,30);
    fill(255); 
    text(i+1,lights[i].x-4, lights[i].y +5); 
    }

push(); 
noStroke(); 
fill(255); 
text("click to place next light sensor" + (next + 1), 20,30); 
pop(); 

createNotesPrompt(); 

for (let i = circles.length - 1; i >=0; i--) {
    circles[i].x +=4; 
    noStroke(); 
    fill(255,180,20+[i]); 
    circle(circles[i].x, circles[i].y,20); 

    if (circles[i].x > width +10) {
        circles.splice(i,1);
    }
}

}

function keyPressed() { 
    if (key === ' ') {
        started = true; 
        userStartAudio(); 
        if (vid.elt.paused) vid.elt.play(); 
        else vid.elt.pause(); 
}
}

function mousePressed() {
    lights[next].x = mouseX; 
    lights[next].y = mouseY; 
    console.log("light"+ (next+1) + ":" + mouseX + "," + mouseY); 
    next = (next+1) % 12;
}

function createNotesPrompt() {
    push(); 
    fill(255); 
    textSize(15); 
    text("click on lights to create notes", 480,620); 
    textSize(12); 
}