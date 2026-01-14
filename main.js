"use strict"

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d")

// Go FullScreen
function goFullScreen() {
    if(canvas.requestFullscreen) {
        canvas.requestFullscreen();
    }
    else if(canvas.webkitRequestFullScreen){
        canvas.webkitRequestFullScreen();
    }
    else if(canvas.mozrequestFullScreen) {
        canvas.mozrequestFullScreen();
    }
}

// doing some tests to see how canvas works
function draw(x, y, w, h) {
    ctx.fillStyle = "rgb(200 0 0)";
    ctx.fillRect(x , y, w, h);

    var height = Math.random(0, 10) * 100 + 1;
    console.log(height);
    ctx.fillStyle = "rgb(0 0 100 / 50%)";
    ctx.fillRect(x, 30, 50, height);
}

function drawSpecialRect() {
    ctx.fillRect(25, 25, 100, 100);
    ctx.clearRect(45, 45, 60, 60);
    ctx.strokeRect(50, 50, 50, 50);
}

drawSpecialRect();
draw(20, 20, 20, 100);