const canvas = document.getElementById('theCanvas');
const ctx = canvas.getContext('2d');

let canvasWidth  = canvas.width;
let canvasHeight = canvas.height;

ctx.fillStyle = 'white';
ctx.fillRect(0,0,canvasWidth,canvasHeight);

ctx.beginPath();
ctx.fillStyle = 'red';
ctx.arc(canvasWidth/2, canvasHeight/2, canvasHeight/4, 0, 2 * Math.PI);
ctx.fill(); 

