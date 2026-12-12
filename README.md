# Ex07 Smiley Drawing using HTML5 Canvas

## Date: 12-12-2026

## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.

## DESIGN STEPS:

### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

### index.html
```html
<!DOCTYPE html>
<html>
<head>
  <title>Smiley Drawing</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Smiley using HTML5 Canvas</h1>
  <canvas id="smiley" width="300" height="300"></canvas>
  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
body {
  font-family: Arial;
  background: linear-gradient(to right, #ff9800, #e91e63);
  text-align: center;
  margin: 0;
  padding-top: 40px;
  height: 100vh;
}
h1 {
  color: white;
}
canvas {
  background: white;
  border: 5px solid #222;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}
```

### script.js
```js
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
```

## OUTPUT
![alt text](<Screenshot 2026-12-12 194509.png>)
## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.