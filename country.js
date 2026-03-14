
/*
    This script contains functions to draw 
    elements on a canvas, showing a scene in
    the country with day/night cycles.

    Author: Josh Archer
    Author: <Cristian Rosas Burciaga>
    File: country.js
    Date: <02 / 04 / 2026>
*/

//the drawing context, canvas size, and day/night setting
let ctx;
let canvasWidth, canvasHeight;
let dayTime = true;

//this function runs on page load (DO NOT EDIT!)
window.onload = function () {
    //select the canvas
    const canvas = document.getElementById('myCanvas');

    //get the context and canvas size to draw with
    ctx = canvas.getContext('2d');
    canvasWidth = canvas.width;
    canvasHeight = canvas.height;

    //draws the scene (this is handled by each student...)
    drawScene();

    //this flips the day/night cycle
    const button = document.querySelector('#switch');
    button.onclick = function () {
        dayTime = !dayTime;
        drawScene();
    }
}

/*
    Draws a house from a rectangle and 
    polygon in the countryside depicted.
*/
function drawHouse() {
    //Draw house...
    if (dayTime === true) {
        ctx.fillStyle = "#ffc0cb";
    } else {
        ctx.fillStyle = "#ad727c";
    }
    ctx.fillRect(100, 400, 120, 150);
    ctx.strokeRect(100, 400, 121, 151);

    //Draw roof...
    if (dayTime === true) {
        ctx.fillStyle = "#9e05e4";
    } else {
        ctx.fillStyle = "#2f0244";
    }
    ctx.beginPath();
    ctx.moveTo(70, 400);
    ctx.lineTo(250, 400);
    ctx.lineTo(160, 300);
    ctx.closePath();
    ctx.fill()
    ctx.stroke();

    //Draw door...
    ctx.beginPath();
    ctx.fillRect(170, 490, 40, 60);
    if (dayTime === true) {
        ctx.fillStyle = "yellow";
    } else {
        ctx.fillStyle = "#cdcd0d";
    }
    ctx.arc(200, 525, 3, 0, Math.PI * 2);
    ctx.fill();

    //Draw window
    if (dayTime === true) {
        ctx.fillStyle = "#5bd9ff";
    } else {
        ctx.fillStyle = "#123039";
    }
    ctx.fillRect(113, 490, 45, 45);
    ctx.strokeRect(112, 489, 47, 47);

    ctx.beginPath();
    ctx.moveTo(135.5, 490);
    ctx.lineTo(135.5, 535);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(113, 512.5);
    ctx.lineTo(158, 512.5);
    ctx.stroke();
}

/*
    Draws a pond from three ellipses
    in the countryside depicted.
*/
function drawPond() {
    if (dayTime === true) {
        ctx.fillStyle = "#55a1a8";
    } else {
        ctx.fillStyle = "#2b575d";
    }
    ctx.beginPath();
    ctx.ellipse(600, 400, 120, 60, Math.PI * 2, 0, 60);
    ctx.closePath();
    ctx.ellipse(550, 450, 70, 50, Math.PI * 2, 0, 7);
    ctx.closePath();
    ctx.ellipse(660, 440, 90, 40, Math.PI * 2, 0, 7);
    ctx.fill();

}

/*
    Draws the ground, sky, and moon/sun
    depending on the day/night cycle.
*/
function drawBackground() {
    //sky
    if (dayTime === true) {
        ctx.fillStyle = "#88ceeb";
    } else {
        ctx.fillStyle = "#010f53";
    }
    ctx.beginPath();
    ctx.fillRect(0, 0, 800, 250);

    //ground
    if (dayTime === true) {
        ctx.fillStyle = "#33d733";
    } else {
        ctx.fillStyle = "#00382e";
    }
    ctx.beginPath();
    ctx.fillRect(0, 250, 800, 350)

    //sun or moon
    if (dayTime === true) {
        ctx.fillStyle = "yellow";
    } else {
        //drawing stars function
        drawStars();
        ctx.fillStyle = "#add8e7";
    }
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
}

/*
    Draws random stars (circles) in the sky
    when the night cycle is toggled.
*/
function drawStars() {
    if (dayTime === false) {
        ctx.fillStyle = "white";
        for (let i = 1; i <= 70; i++) {
            const xCoord = randomBetween(2, 798);
            const yCoord = randomBetween(2, 248);
            // console.log(`(${xCoord}, ${yCoord})`);
            ctx.beginPath();
            ctx.arc(xCoord, yCoord, 1.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

/*
    Draws a line of trees on the horizon
    using a loop and the drawTree() function.
*/
function drawTreeLine() {
    //+60 in x-axis for each iteration

    for (let i = 0; i <= 20; i++) {
        drawTree(i * 60, 230);
    }
}

/*
    Draws a single tree at the position
    provided.
*/
function drawTree(x, y) {
    if (dayTime === true) {
        //Draw trunk...
        ctx.fillStyle = "#894616";
    } else {
        ctx.fillStyle = "#1b1601";
    }
    ctx.beginPath();
    ctx.fillRect(x, y, 25, 60);

    //Draw three leaves using drawLeaf()...
    drawLeaf(x, y);
}

/*
    Draws three broad leaves (circles) at the top
    of a tree at the position provided.
*/
function drawLeaf(x, y) {
    if (dayTime === true) {
        ctx.fillStyle = "#018001";
    } else {
        ctx.fillStyle = "#013017";
    }
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.closePath();
    ctx.arc(x + 12.5, y - 20, 20, 0, Math.PI * 2);
    ctx.closePath();
    ctx.arc(x + 25, y, 20, 0, Math.PI * 2);
    ctx.fill();
}

//Draw duck
function drawDuck() {

    if (dayTime === true) {
        //duck head
        ctx.fillStyle = "yellow";
        ctx.beginPath();
        ctx.arc(360, 470, 20, 20, 0, Math.PI * 2);
        ctx.fill();
        
        //duck neck
        ctx.fillRect(358, 485, 8, 14);

        //duck body
        ctx.beginPath();
        ctx.arc(380, 495, 30, 0, Math.PI, false);
        ctx.fill();

        //duck wing
        ctx.beginPath();
        ctx.ellipse(380, 510, 13, 5, 4, 0, 10);
        ctx.stroke();

        //duck beak
        ctx.fillStyle = "orange";
        ctx.beginPath();
        ctx.ellipse(337, 465, 5, 12, 7.8, 6, 10);
        ctx.fill();

        //duck eye
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(353, 463, 5, 0, 10);
        ctx.fill();

        //duck feet
        ctx.fillRect(382, 525, 2, 10);
        ctx.fillRect(372, 524, 2, 11);
        ctx.fillRect(368, 533, 4, 2)
        ctx.fillRect(378, 533, 4, 2)

        //grape 
        ctx.fillStyle = "purple";
        ctx.beginPath();
        ctx.arc(310, 480, 6, 10, 0, Math.PI * 2);
        ctx.arc(320, 480, 6, 10, 0, Math.PI * 2);
        ctx.arc(330, 480, 6, 10, 0, Math.PI * 2);
        ctx.moveTo(330, 488);
        ctx.arc(325, 488, 6, 10, 0, Math.PI * 2);
        ctx.arc(315, 488, 6, 10, 0, Math.PI * 2);
        ctx.arc(320, 496, 6, 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fill();
        //grape stem
        ctx.beginPath();
        ctx.arc(327, 475, 8.5, 11, 15.7, Math.PI);
        ctx.stroke();
    } else {
        //duck head
        ctx.fillStyle = "#cdcd0d";
        ctx.beginPath();
        ctx.arc(560, 390, 20, 20, 0, Math.PI * 2);
        ctx.fill();

        //duck neck
        ctx.fillRect(558, 405, 8, 14);

        //duck body
        ctx.beginPath();
        ctx.arc(580, 415, 30, 0, Math.PI, false);
        ctx.fill();

        //duck wing
        ctx.beginPath();
        ctx.ellipse(580, 430, 13, 5, 4, 0, 10);
        ctx.stroke();

        //duck beak
        ctx.fillStyle = "#cb8300";
        ctx.beginPath();
        ctx.ellipse(537, 385, 5, 12, 7.8, 6, 10);
        ctx.fill();

        //duck eye
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(556, 390, 12, 4, 5, false);
        ctx.stroke();

        //zzz message
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.fillRect(501, 370, 16, 5);
        ctx.fillRect(502, 383, 15, 5);
        ctx.beginPath();
        ctx.ellipse(510, 384, 7, 12, 6.9, 8.7, 11);
        ctx.fill();

        ctx.beginPath();
        ctx.fillRect(476, 365, 16, 5);
        ctx.fillRect(477, 378, 15, 5);
        ctx.beginPath();
        ctx.ellipse(485, 379, 7, 12, 6.9, 8.7, 11);
        ctx.fill();

        ctx.beginPath();
        ctx.fillRect(451, 360, 16, 5);
        ctx.fillRect(452, 373, 15, 5);
        ctx.beginPath();
        ctx.ellipse(460, 374, 7, 12, 6.9, 8.7, 11);
        ctx.fill();
    }
}

function randomBetween(low, high) {
    const value = high - low + 1;
    const num = Math.floor(Math.random() * value) + low;
    return num;
}



/*
    Begins all drawing of element on the canvas.
    drawScene() should call the functions above.
*/
function drawScene() {
    drawBackground();
    drawHouse();
    drawPond();
    drawTreeLine();
    drawDuck();
}