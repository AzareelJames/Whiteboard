const board = document.createElement("canvas");
board.style.position = "fixed";
board.style.top = "0";
board.style.left = "0";
board.style.cursor = "crosshair";
board.style.backgroundColor = "#ffffff";

const size = document.getElementById("size");

function resizeCanvas() {
    board.width = window.innerWidth;
    board.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

document.body.appendChild(board);

const ctx = board.getContext("2d");
ctx.strokeStyle = "#000000";
ctx.lineWidth = size.value;
ctx.lineCap = "round";
ctx.lineJoin = "round";

let isDrawing = false;
let eraser = false;
let lastX = 0;
let lastY = 0;

function startDrawing(e) {
    isDrawing = true;
    [lastX, lastY] = [e.clientX, e.clientY];
}

function draw(e) {
    if (!isDrawing) return;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.clientX, e.clientY);
    ctx.stroke();

    [lastX, lastY] = [e.clientX, e.clientY];
}

function stopDrawing() {
    isDrawing = false;
}

board.addEventListener("mousedown", startDrawing);
board.addEventListener("mousemove", draw);
board.addEventListener("mouseup", stopDrawing);
board.addEventListener("mouseout", stopDrawing);
addEventListener("keypress", e => {
    if (e.key.toLowerCase() !== "e") return;
    eraser = !eraser;
});
addEventListener("keypress", e => {
    if (e.key.toLowerCase() !== "c") return;
    ctx.clearRect(0, 0, board.width, board.height);
    size.value = 5;
});


let preCond = eraser;


setInterval(() => {
    ctx.lineWidth = size.value;

    if (eraser && preCond != eraser) {
        ctx.strokeStyle = "#ffffff";
    } else if (!eraser && preCond != eraser){
        ctx.strokeStyle = "#000000";
    }

    preCond = eraser;
}, 100);