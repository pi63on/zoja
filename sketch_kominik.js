let myPlayer = videojs("current_video", {});
myPlayer.pause();
myPlayer.currentTime(0)
// for CHanging Time

let timeList  = [0, 0.165891, 0.322838, 0.480299, 0.639825, 0.777593, 0.917299, 1.060298, 1.218953, 1.357112, 1.501844, 1.677918, 1.818698, 1.957831, 2.10046, 2.276792, 2.418225, 2.559586, 2.69823, 2.840043, 2.994312, 3.139577, 3.27253, 3.417055, 3.575106];
let posList = [343, 102, 327, 108, 302, 114, 277, 122, 267, 139, 248, 153, 240, 162, 236, 159, 225, 153, 216, 156, 208, 176, 211, 176, 195, 170, 179, 172, 171, 168, 171, 172, 168, 170, 176, 164, 165, 160, 152, 160, 141, 156, 127, 154, 117, 154, 103, 155, 93, 150];

let timeMarker = 0;
maxIntPlace = [0 , 0];

let isPlaying = false;

let vid;
let myFrame = 0;


let videoDiv = document.getElementById('current_video');
let videoPos =  videoDiv.getBoundingClientRect();
console.log("X: " + videoPos.x + ", Y: " + videoPos.y);

const s1 = function( sketch ){
  sketch.setup = function(){
    let canvas1 = sketch.createCanvas(600, 600);
    canvas1.position(videoPos.x, videoPos.y);
    canvas1.style("z-index: 2"); //# is default in P5.JS
  }
  sketch.draw = function(){
    sketch.clear();
    if (isPlaying){
      myFrame++;
    }
    if (myPlayer.currentTime() == 0){
      timeMarker = 0;
    }
    sketch.noStroke();
    
    if (sketch.abs(timeList[timeMarker] - myPlayer.currentTime())< 0.05 && timeMarker<timeList.length){
      maxIntPlace = [posList[timeMarker*2] * 600/400 , posList[timeMarker*2 + 1]* 600/400 ]  ;
      timeMarker++;
    }
    
    sketch.stroke(238, 249, 134), sketch.noFill();
    if (myPlayer.currentTime() <= 3.724831){
      sketch.circle(maxIntPlace[0], maxIntPlace[1], 30);
    }
    if (myPlayer.currentTime() >= 4.80){
      myPlayer.currentTime(0);
      timeMarker =0 ;
    }
    sketch.text(myPlayer.currentTime(), 2, 12);
  }

  sketch.mousePressed = function(){
    // let canvas = createCanvas(600, 600);
    //   canvas.style("z-index: 2"); //# is default in P5.JS
    //   canvas.position( 8, 8);
    
    if (!isPlaying){
      myPlayer.play();
      // vid.play();
      
    } else {
      myPlayer.pause();
      // vid.pause();
    }
    isPlaying = !isPlaying;

  }
}

new p5(s1);


let img;
const s2 = function( sketch ){

  sketch.preload = function(){
    img = sketch.loadImage('gphase.jpg');

  }
  let x = 0 ,y = 0;
  let t = 0;

  sketch.setup = function(){
    let canvas2 = sketch.createCanvas(600, 500);
    canvas2.position( videoPos.x, videoPos.y + 600 + 8 );
    canvas2.style("z-index: 1"); //# is default in P5.JS
  }
  sketch.draw = function(){
    sketch.clear();
    
    sketch.image(img, 0, 0, 600, 400 )
    t += 0.1;
    sketch.stroke('black');
    sketch.noFill();
    sketch.rect(0, 0, 600, 400);
    sketch.translate(0, 400);
    let gspeed = sketch.map(sketch.noise(sketch.frameCount / 100), 0, 1, 0.02, 50);
    for (let x = 0; x<sketch.width; x+=1){
      y = (sketch.sin(x/50 - t/gspeed)  )*50*sketch.sin(x/2 - t*2);
      sketch.circle(x+sketch.randomGaussian(0, 0.1),y+sketch.randomGaussian(0, 0.1), 0.5);
      }
  }

}

new p5(s2);
// const s3 = function( sketch ){

//   sketch.preload = function(){
//     img = sketch.loadImage('gphase.jpg');

//   }
//   sketch.setup = function(){
//     let canvas3 = sketch.createCanvas(600, 600);
//     canvas3.position( videoPos.x, videoPos.y + 800 + 16 );
//     canvas3.style("z-index: 1"); //# is default in P5.JS
//     sketch.image(img, 0, 0, 600, 600 )
//   }

// }

// new p5(s3);