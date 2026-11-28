// import {getVolume} from 'mic-module';
// import { getSmoothPressure, isPen } from 'pen';
// import { getColor } from 'palette-link';

let prevX;
let prevY;
let brushX;
let brushY;
let lerpFactor = 0.1;
let steps = 10;
let drawingBuffer;
let picker;
let prevSize = 0;
let mic;
let brushSize;

function setup() {
  createCanvas(800, 1000);
  drawingBuffer = createGraphics(600, 700);
  drawingBuffer.noStroke();
  drawingBuffer.fill(0);
  frameRate(60);
  picker = window.createCustomColorPicker('#FF0000');
  mic = createCustomMic();
  brushSize = createCustomSlider(1, 100, 20, 1);

  // slider = createSlider(1, 500, 50); // min max current
  // slider.position(10, 10); // where it is
  // slider.size(80); // how wide it is
  // slider is between 10,10 and 90,10

  // slider not as important because i'm the only one using it. I want to show how the function maps sound to brush size.
}

function draw() {
  background(255);
  image(drawingBuffer, 0, 0);
  
  let vol = mic.getLevel();

  // let amplified = Math.pow(vol, 1/sensitivity); // vol to the 1/sensitivity
  // let brush_pressure = Math.pow(getSmoothPressure(),1.3);
  //let brush_pressure = isPen() ? 10*Math.pow(getSmoothPressure(),2) : 0.01;
  //let brush_size = (1 + (vol*100))+ Math.pow(brush_pressure, 5) ;
  let constant = brushSize.value();
  let brush_size = (constant + 100*vol); // old brush
  //brush_size = (10 + (vol*100))+ Math.pow(brush_pressure, 5); // big brush
  //let brush_size = 5 + 2 + vol + brush_pressure;

  //let brush_size = 10
  
  if (mouseIsPressed){
    for (let i = 0; i < steps; i++) {
      let ratio = i / steps // wherever ratio the i is in at the for loop
      let x = lerp(prevX, mouseX, ratio)
      let y = lerp(prevY, mouseY, ratio)
      //let c = myPicker.color();

      drawingBuffer.fill(picker.color())
      //drawingBuffer.fill('black')
      drawingBuffer.circle(x, y, brush_size);
      //drawingBuffer.circle(x, y, brush_size/2, brush_size*2)
    }
  } else { // when hovering
    push();
    noFill();
    strokeWeight(0.5);
    circle(mouseX, mouseY, brush_size);
    pop();
  }
  prevX = mouseX;
  prevY = mouseY;
}

