# PARSA'S JOURNAL

## Oct 7,2026
Through my process of making a markdown, I learned that there are several different languages that are used for designing web interfaces. I also learned that much of coding is about researching language libraries and finding the right resources online. Memorizing all the syntax is not immediately possible but learning how to find the right answers to your questions is. In this way, the process of making this markdown required a lot more agency than I would have expected from the first assignment in this class. I had to figure how to navigate my github, what markdown even is, how the syntax works, etc. All and all, I think this skill of finding answers on your own is going to be especially useful for my future coding endeavours. 

## Oct 16,2026 
The conditionals prototyping assignment challenged me in learning how to break down visual ideas into functional code. I kept running into a roadblock when I had an idea of what I wanted to make but didn't know how to execute it. Slowly, I learned how to organize variables into different objects, play around with different calculations and make interactive drawings. 

For prototype one, I experimented with using variables mouseX and mouseY to control the movement of several "lasers". I used the mouse variables to both synchronize them and create lasers that moved in a perpendicularly. 
For prototype two, I used the mouse variables to control fill functions. I also experimented with using the mouse variable to control the amount of glow for the windows. It didn't give me the exact effect I wanted but it was interesting to try. 
For prototype three, I created a rocket that launches at an angle using the angleMode and rotation function. I also learned how to have multiple functions that are tethered to the variables of a single object. I also experimented with creating speed and acceleration variables to modulate the movement of the rocket. 

For my future prototypes I want to learn more about how to use sin and cos functions to make my movements more dynamic.

## Conditionals

The conditionals prototyping assignment helped me understand how the user's actions can be used to affect the code . Something I really struggled with during this assignment and the last one was understanding how to turn an idea into logical coding steps. I figured out that making a drawing and then drawing out a system of what your code might look like in terms of variables and functions really helps in demystifying the process. 

For my first prototype, I experimented with simple if statements, as well as using a true or false variable to have my if statement trigger a continuous event(the laser continuously moving). I also played around with having pop up text and changing colours. My second prototype goes more in depth into using the mouseX and Y function within if statements. I also became more comfortable with constraints while writing the function that moves the eyes. 

For my last prototype, I decided to go into a more experimental abstract direction, experimenting with dynamic motion and background gradients. I finally got to use the map and lerpColor functions! 

Overall, I can feel myself becoming more comfortable with breaking down an idea into organized code and certain syntax is becoming muscle memory. 

## Events 

For my first prototype, I made a penguin that jumps up and down when the mouse is pressed, and you can make it jump higher by scrolling up on the mouse wheel. To do this, I used the mousePressed and mouseWheel event handlers. When the mouse is pressed, the penguin moves up 5 pixels every frame until it reaches the jump height, and then it comes back down until it lands on the ground. Each time the mouse wheel is scrolled up, the jump height goes up by 10, but I set a maximum so the penguin can't jump past the top of the 500 pixel canvas. I also learned new ways of writing if statements, where a "!" before a variable checks that the variable is false. I used goingUp and goingDown variables so that once the penguin is jumping, it can't jump again until it lands. While making this, I ran into a bug where the penguin wouldn't jump at all because I wrote goingUp = false instead of !goingUp. This reminded me of the difference between setting a variable and checking it.

For my second prototype, I made a simple drawing tool where a circle is placed wherever the mouse is pressed, and the colour of the circle can be changed to red, green or blue using the R, G and B keys. To do this, I used the mousePressed and keyPressed event handlers. In keyPressed, I used if statements that check which key was pressed with key === "r", and then change the circleColour variable. I only drew the background once in setup, so the circles stay on the canvas instead of being erased every frame. I also added a colour indicator that shows which colour is selected, but the text kept writing on top of itself because the background was never redrawn. I fixed this by drawing a rectangle the same colour as the background behind the text before writing it again.

For my third prototype, I made a slingshot game where you press on a ball, drag it back, and let go to launch. To do this, I used the mousePressed and mouseReleased event handlers. In mousePressed, I used dist() to check if the mouse is on the ball before it starts dragging. In mouseReleased, the ball is launched, and its speed depends on how far it was pulled back. A longer pull also makes it fly faster. I also added gravity so the ball curves down, and when it goes off the screen it goes back to its starting point on the slingshot..

Overall, I learned a lot about how to order event handlers, and how they interact with different conditional statements. 

## Functions

For my first function prototype, I wanted to make something small that still felt dynamic. I took inspiration from one of Pippin’s examples where he has a fly jitter around. I used the same format except I constrained the x and y of the fly within a jar. 
I stored the jar and the fly as JavaScript objects, then wrote a moveFly() function that takes both as parameters and returns a new position for the fly. Each frame the fly jumps a small random distance, giving it a jagged motion. 

One of the challenges I faced is that I called moveFly(f, j) instead of moveFly(fly, jar) and eventually understood that parameter names only exist inside their own function.I also keep misspelling constrain….Overall, I really liked how alive the end result felt. 

For my second functions prototype, I made a light bulb that turns on when the mouse hovers over it. I stored the bulb as an object with an x, y and size, and wrote an isMouseOver() function that takes the bulb as a parameter. It measures the distance from the mouse to the bulb's center and returns true if that distance is smaller than the radius. In draw(), the result decides what the fill of the light bulb will be. 
I then added a grey handle to make it look more like a lightbulb. This prototype taught me how to use object parameters and returns when it comes to true or false statements. 

For the last prototype, I made a sunset that you control with the mouse. The sun follows the mouse up and down and the sky gets darker as your mouse moves down. I stored the sun as an object and wrote getSkyBrightness(), which takes the sun as a parameter and uses map() to turn its height into a brightness between 255 and 0. That number then goes into background().
I accidentally put background() in setup() instead of draw(). Because setup() only runs once, the sky never changes colour, and the sun left a long yellow smear across the canvas every time I moved the mouse. Then, moving background() into draw() fixed it and the sky now gets redrawn every frame. Overall, the Functions prototypes taught me a lot about how to have object parameters change inside a function and then return the value to somewhere else in the program. 

## Arrays 

For my first prototype, I made a rainbow out of six colours stored in an array. A for loop goes through the array and draws one stripe for each colour. At first, each stripe was placed at i * 100, which gave me a static rainbow. I wanted the program to be a bit more interactive so I played with swapping the fixed 100 for mouseX, so the stripe positions becomes i * mouseX.
That one small change made a big difference. When the mouse is on the far left, mouseX is 0, so every stripe stacks in the same spot.. As the mouse moves right, the gaps grow and the rainbow fans out across the canvas. This prototype helped me understand how adding variables inside a for loop can affect the visual outcome. 

For my second arrays prototype, I went back to my buzzing fly in a jar from my functions prototypes. The original only had one fly stored in a single object, so I wanted to see what would happen if the jar could hold many flies. I replaced the single fly with an empty array called flies. The sketch starts with one fly and every time the mouse is clicked, push() adds a new fly to the middle of the jar.
I liked seeing how an older prototype could grow into something new. Clicking a few times turns one lonely little fly into a crowded jar. It also showed me that arrays make it easy to scale up a simple idea without rewriting the whole thing.

For my third prototype, I made a Christmas tree that you decorate by clicking. Every click adds an ornament to an array at the mouse's x and y position. At first I was thinking of making a fixed list of ornament positions but I realized it could be more interactive if the x and y were decided by the user’s mouse prototype. 

Across all three prototypes, I learned that arrays are very useful when it comes to shapes that repeat, or that increase in number from the user’s input. 







