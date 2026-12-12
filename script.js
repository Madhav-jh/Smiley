var canvas = document.getElementById("smiley");
var ctx = canvas.getContext("2d");

// Face
ctx.beginPath();
ctx.arc(150, 150, 120, 0, Math.PI * 2);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.lineWidth = 5;
ctx.strokeStyle = "orange";
ctx.stroke();

// Left eye
ctx.beginPath();
ctx.arc(105, 110, 15, 0, Math.PI * 2);
ctx.fillStyle = "black";
ctx.fill();

// Right eye
ctx.beginPath();
ctx.arc(195, 110, 15, 0, Math.PI * 2);
ctx.fillStyle = "black";
ctx.fill();

// Nose
ctx.beginPath();
ctx.arc(150, 150, 8, 0, Math.PI * 2);
ctx.fillStyle = "red";
ctx.fill();

// Smiling mouth
ctx.beginPath();
ctx.arc(150, 170, 60, 0, Math.PI);
ctx.lineWidth = 6;
ctx.strokeStyle = "black";
ctx.stroke();