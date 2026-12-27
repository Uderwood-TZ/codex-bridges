"use strict";
// Render the decorative cards locally, without network requests.
(() => {
const pi = Math.PI, tau=2*pi, {sin,cos,exp,sqrt,pow,abs} = Math;
let seed=60723;
function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const boards=Array.from(document.querySelectorAll(".tile canvas"));
function canvas(i) {
  const el=boards[i];
  el.width=el.height=640;
  return el.getContext("2d");
}
function gradient(c,start,end,colors) {
  let g=c.createLinearGradient(...start,...end);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
  return g;
}
function background(c,colors){
 c.fillStyle=gradient(c,[0,0],[160,640],colors);
 c.fillRect(0,0,640,640);
}
function glow(c,x,y,r,color) {
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color);g.addColorStop(1,"transparent");
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function dot(c,x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
}
function sky(c) {
 for(let i=0;i<470;i++)dot(c,random()*640,random()*380,random()**5*2+.4,"rgba(255,255,255,"+random()*.8+")");
}
// Thin-film light on a wavy height field, with a fine mesh over the surface.
function water(){
 let c=canvas(0);
 const image=c.createImageData(640,640);
 function height(x,y) {
  const r=Math.hypot(x-.18,y+.4);
  return .28*sin(4*x+1.6*y+.6*sin(3*y))+.21*cos(5*y-2*x)+.2*sin(8*r+.8*sin(5*x))+.07*sin(6*x-8*y);
 }
 for(let j=0;j<640;j++)for(let i=0;i<640;i++){
  const x=i/320-1,y=j/320-1,h=height(x,y),a=(height(x+.002,y)-h)*500,b=(height(x,y+.002)-h)*500;
  const z=1/sqrt(1+.28*(a*a+b*b)),u=-a*.53*z,v=-b*.53*z;
  const lum=(.55+.45*(.3*u-.62*v+.7*z)),ph=5.7*z+1.68*h+v*1.3;
  const band=x=>Math.pow(Math.max(0,1-Math.abs(x)),4);
  let shine=1.3*band((u*.45+v*.7+z*.22-.47)*5)+.55*band((v+.52)*6)+.7*band((u+.46)*12);
  const ripple=.08*Math.pow(.5+.5*sin(170*h),6);
  let r=(.46+.46*cos(ph+1.82))**3,g=(.51+.39*cos(ph-1.35))**1.4,blue=.66+.30*cos(ph+.46);
  const w=.075*(random()-.5),k=(j*640+i)*4;
  image.data[k]=255*(.055+lum*r+shine*.86+ripple+w);
  image.data[k+1]=255*(.09+lum*g+shine+ripple+w);
  image.data[k+2]=255*(.20+lum*blue+shine*.85+ripple+w);
  image.data[k+3]=255;
 }
 c.putImageData(image,0,0);
}
function hills(){
 const c=canvas(3);
 background(c,["#3b3275","#b988c0","#ffc89d","#f0caa5"]);
 sky(c);
 glow(c,388,253,223,"#ffac8b");
 dot(c,388,253,82,"#fff3d6");
 for(let j=0;j<6;j++){
  const y=296+j*57,phase=j*3.6;
  const line=x=>y+41*sin(phase+x*.009)+17*sin(phase*.9-x*.017)+10*sin(phase+x*.024);
  const g=gradient(c,[0,y-60],[0,y+118],[["#edd1bc","#daa4be","#c490b7","#7e65ad","#584e9e","#453479"][j],["#ae839c","#a271a6","#82529b","#42377c","#282455","#141538"][j]]);
  c.beginPath();c.moveTo(0,690);
  for(let x=0;x<=642;x+=2)c.lineTo(x,line(x));
  c.lineTo(642,690);c.fillStyle=g;c.fill();
  for(let i=0;i<34;i++){
   c.beginPath();
   for(let x=0;x<=642;x+=3)c.lineTo(x,line(x)+i*(3.9+1.7*sin(x*.012+phase)));
   c.strokeStyle=i===0?"#fff2dcce":"#ffe0de42";c.lineWidth=1;c.stroke();
  }
 }
}
// Draw a raised @ symbol in a continuous spectrum of colors.
function mention(){
 const c=canvas(1);
 background(c,["#09081c","#101531","#060611"]);
 c.globalCompositeOperation="screen";
 glow(c,334,316,310,"#24307c");
 c.globalCompositeOperation="source-over";
 let gradient=c.createConicGradient(.35,320,315);
 ["#fd67c4","#f76995","#ffd36e","#75f9c3","#67e3ff","#5c87ff","#bd76ff","#fd67c4"].forEach((color,i)=>gradient.addColorStop(i/7,color));
 c.font="650 535px Arial, sans-serif";
 c.textAlign="center";
 const b=c.measureText("@");
 const y=320+(b.actualBoundingBoxAscent-b.actualBoundingBoxDescent)/2;
 c.shadowBlur=41;c.shadowColor="#6124ff";
 c.fillStyle=gradient;
 c.fillText("@",324,y);
 c.shadowBlur=0;
 for(let d=26;d>0;d--){
   c.fillStyle="hsl("+(218+1.3*d)+" 90% "+(40-d*.93)+"%)";
   c.fillText("@",315+d*.64,y+d);
 }
 c.fillStyle=gradient;
 c.fillText("@",315,y);
 c.lineWidth=4.5;
 c.strokeStyle="rgba(255,255,255,.6)";
 c.strokeText("@",315,y);
 c.globalCompositeOperation="screen";
 for (const [x,y,r] of [[137,185,68],[349,99,95],[443,395,80],[276,531,70]])glow(c,x,y,r,"#d6faff96");
 for(let i=0;i<82;i++){
   let x=random()*640,y=random()*640,r=1+random()**5*8;
   if(Math.hypot(x-320,y-320)>246)dot(c,x,y,r,"#8fc6ff85");
 }
}
function codeParticles(){
 const c=canvas(2);
 background(c,["#c4cedd","#f6f7ff","#cfdbeb"]);
 const strokes=[[222,198,83,320],[83,320,222,442],[376,132,264,508],[419,198,557,320],[557,320,419,442]];
 for (let i=0;i<14500;i++){
   const [a,b,d,e]=strokes[Math.floor(random()*5)];
   const u=random(),r=Math.pow(random(),1.4)*34+random()**24*115,t=random()*tau;
   let x=a+(d-a)*u+r*cos(t),y=b+(e-b)*u+r*sin(t);
   dot(c,x,y,.7+random()**3*4.2,"rgba(17,23,45,"+(.18+.6*random())+")");
 }
}
// A bundle of curved light paths joins points on opposite sides.
function threads(){
 const c=canvas(4);
 background(c,["#0a1024","#111e3d","#090a1e"]);
 c.globalCompositeOperation="screen";
 glow(c,210,320,330,"#13468e74");
 glow(c,523,347,310,"#5f1a7a65");
 for(let i=0;i<340;i++) {
   const t=i/340, phase=t*3.75+1.3;
   const color=gradient(c,[0,210],[620,330],["#52edff","#4085ff","#ce74ff","#ff8491"]);
   const y=x=>314+42*cos(phase*.7+x*4)+sin(x*5.5+phase)*143+83*sin(phase*3+x*8.5);
   c.beginPath();
   for(let j=0;j<=160;j++)c.lineTo(j*4,y(j/160));
   c.strokeStyle=color;c.lineWidth=i%15===0?2.5:1.05;c.globalAlpha=i%15===0?.56:.22;
   c.stroke();
   const u=random();
   if(i%3===0){
     c.globalAlpha=.92;
     glow(c,u*640,y(u),12,"#62caff");
     dot(c,u*640,y(u),random()*2.6+.7,"#fff");
   }
 }
}
[mention,hills,threads,codeParticles,water].forEach(fn=>fn());
})();
