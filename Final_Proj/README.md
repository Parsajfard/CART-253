# FINAL PROJECT

Parsa Fard

[View this project online]((https://parsajfard.github.io/CART-253/Final_Proj/))

## Week 1

Over the last 2 years, I’ve been collecting videos of different public lights short-circuiting/blinking and I’ve always wanted to know what might be communicated if I could translate them as morse code. My Idea for my final project is to create a program that can read these videos and translate the light’s flickering to both sound and letters. 

I started my prototype off by learning how to play videos in p5.js using the createVideo function and also other video functions in javascript like vid.elt.loop and vid.elt.muted. At first I just let the video play as its own element on the page, but I realized that if I wanted to read anything from it, it had to actually be drawn onto the canvas. So I hid it with vid.hide() and used image() to draw it in the middle of the canvas.

To start, I tested how I might get the information from the flashing lights by using my mouse and a get function to read pixel changes in the video. To do this, I created a get function that extracts the pixel my mouse is currently hovering over, compares its brightness against my set threshold and then decides whether flashOn is true or false.

This didn't immediately work because it was comparing what get() returned straight to the threshold, not realizing that get() gives back an array of four numbers (red, green, blue and alpha). Once I logged it in the console I could see the array and figured out I needed to turn those numbers into one value somehow. I thought about only using the red channel since the lights look kind of orange, but some of the flashes look more white. In the end I just added R, G and B together and divided by 3. I know it's not the most accurate way to measure brightness, but I only need to know flash vs. no flash.

I started by setting my threshold at 150 thinking the flashes would be really bright, but once the video was scaled down on the canvas a lot of them were not triggering the flashOn . I watched the numbers in the console while the video played and landed on 50, which seems to catch the flashes without the background setting it off.

Once I got that down, I knew I needed to sketch out a larger system of how I would convert this data into 1) a sound trigger and 2) a function that reads the time between flashes and converts this into a letter. I was a bit overwhelmed but I decided to break it down into the following steps:
Create fixed reader circles where the light flashes are being read. Each circle needs its own flashOn variable.
Turn those flashOn variables into unique sounds, using a simple if statement for each.

Now for the morse code… each letter corresponds to a delay time between flashes, so maybe something like "if the delay time is 5 sec, draw an A"…
When testing the get function, I noticed that I can either have it extract a single pixel from the video, or have it grab a defined rectangle. The single pixel was too jumpy and flickered on and off. if my mouse was even slightly off the light it missed completely. So I switched to grabbing a 50x50 rectangle. The rectangle also gives back an image instead of an array, so to get one number I used the resize(1, 1) function to squish it down into a single pixel that holds the average colour of the whole area. Then I could run the same RGB average and threshold check from before. 

## Week 2 

At the end of week 1 I had one rectangle reading the video and deciding if the light was on or off. That worked but the video has 12 lights…  so this week was about figuring out how to read all of them at once.

My first idea was to just copy and paste. I already had lightX, lightY and flashOn as variables for my one light, so I started making light2X, light2Y, flashOn2 and so on, until I realized how inefficient it was going to be. That would have been 36 variables and 12 copies of the same if statement, and if I wanted to change one thing I'd have to change it 12 times. So instead I decided to face my fear of arrays. 

Instead of separate variables, I needed to make each light become its own object that holds its own x, y and flashOn, and all 12 objects go into one lights array. To make this, I used a for loop in setup that pushes a new object into the array 12 times. Since I didn't know exactly where the lights were yet, I just lined them up along the top left using x: 100 + i * 40 so they'd at least be spaced out.

Then I took my rectangle code from week 1 and put it inside a for...of loop, so the same get(), resize(1, 1), RGB average and threshold check runs for every light in the array. Each light gets its own flashOn set to true or false.

I then drew a circle marker for each light so I could see where the readers were, turning orange when flashOn is true and grey when it's off. At first, I had the markers above the function that reads the pixels, so get() was picking up my own grey outlines and numbers along with the video. If you look at my pushes, you can see I had to do a lot of rearranging to figure out the order of things… I then added a brightness number in the top left corner of my screen so that I could see what my reader was doing in real-time. 
By the end of the week I had 12 readers that each knew if their light was on. Next I needed to get them to trigger a sound. At this point in the process, I realized that making my program translate the lights into written morse code would be too ambitious for the time I have. So instead, I decided to stick to making them simply trigger a sound and maybe have the flashOn trigger a shape at the bottom of my canvas going from left to right. Sort of like what morse code looks like. 

## Week 3: 
At the end of week 2 I had 12 readers that each knew if their light was on, but they were still lined up in a row at the top left and not actually sitting on the lights in the video. 

At first I tried using consol.log to get the coordinates of the lights and then hardcode it in my program, but it was too tedious and there was something I liked about the user manually placing the light readers. 
I decided to use mousePressed() so that whenever I click, the next light in the array moves to my mouse's x and y. I made a variable called next that keeps track of which light I'm placing and goes up by 1 every click. Then, I tested it and on the 13th click, it crashed…After some fussing and googling, I realized it’s because lights[12] doesn't exist. So adding % 12 made it so that loops back to the first light and I can redo a placement if I mess one up.

Then came sound. I took a deep dive into p5’s oscillator capabilities and watched Mister Bomb’s youtube video’s on the new oscillator function. I gave each light object its own sine oscillator and a note from the A pentatonic scale. At first nothing played at all because browsers block audio until the user actually interacts with the page. So I added a start screen that says "press space bar to begin", and the space bar calls userStartAudio() and starts the video at the same time.

Once the sound was working it was way too loud with a bunch of lights on at once, and every note made a little clicking noise when it turned on and off. Turning the amp down to 0.08 helped the volume. For the clicking, I learned that amp() can take a second number that fades over time. So now the notes fade in over 0.02 seconds and fade out over 0.1, which sounds a lot smoother.

Last was the shapes I planned to move at the bottom of the canvas. I only wanted a circle to appear once per flash, not on every frame the light is on.I added wasOn to each light and compared it to flashOn. If it's on now but wasn't in the last frame, that's a new flash, and it spawns a circle at the bottom left that slides to the right. My first version removed circles while looping forward and some got skipped, so I flipped the loop to go backwards before using splice(). 

Looking back, I didn't get the program to translate the lights into letters like I imagined in week 1, but it does turn those blinking lights into something you can hear and see. I’m looking forward to continuing working on this over the holidays and incorporating more of my video collection!





