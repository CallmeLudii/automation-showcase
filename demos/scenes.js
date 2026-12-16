(() => {
  "use strict";
  const canvas = document.querySelector("#scene");
  const slider = document.querySelector("#scene-control");
  const output = document.querySelector("#scene-value");
  if (!canvas || !slider || !output) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const colors = ["#d9b477", "#b394dc", "#6c557f", "#ecccb3", "#9ea8d5"];
  const W = canvas.width, H = canvas.height;
  const mode = canvas.dataset.mode;
  const line = (x1,y1,x2,y2,color,width=1) => {
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  };
  const dot = (x,y,r,color) => {
    ctx.fillStyle=color; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  };
  const poly = (points, color, edge) => {
    ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    if (color) { ctx.fillStyle=color; ctx.fill(); }
    if (edge) { ctx.strokeStyle=edge; ctx.lineWidth=1.5; ctx.stroke(); }
  };
  const lerp = (a,b,t) => a+(b-a)*t;
  function paint() {
    const t = slider.valueAsNumber / 100;
    output.value = slider.value + " %";
    const g = ctx.createLinearGradient(0,0,W,H);
    g.addColorStop(0,"#291c3c"); g.addColorStop(1,"#140e24");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    const midX = W / 2, midY = H / 2;
    if (mode === "aura") {
      for (let i=0;i<13;i++) {
        const x=150+i*37, wave=Math.sin(i*.45+t*5)*56;
        poly([[x,midY+74],[x+22,midY+65],[x+55+wave,midY-83],[x+24+wave,midY-69]], colors[i%5]+"38", colors[i%5]);
      }
    } else if (mode === "chronos") {
      for(let ring=0;ring<4;ring++) {
        ctx.strokeStyle=colors[ring]; ctx.lineWidth=2; ctx.beginPath();
        ctx.ellipse(midX,midY,145-ring*26,131-ring*23, t*.6,0,Math.PI*2); ctx.stroke();
      }
      for(let i=0;i<24;i++){
        const a=i/24*Math.PI*2;
        line(midX+Math.cos(a)*110,midY+Math.sin(a)*110,midX+Math.cos(a)*121,midY+Math.sin(a)*121,colors[0]);
      }
      line(midX,midY,midX+Math.sin(t*7)*104,midY-Math.cos(t*7)*104,colors[0],4);
      line(midX,midY,midX+Math.sin(t*3)*70,midY-Math.cos(t*3)*70,colors[1],5);
    } else if (mode === "flora") {
      for(let i=0;i<22;i++){
        const a=i*Math.PI*2/22;
        const r=28+105*t+18*Math.sin(i*1.6);
        const point=[midX+Math.cos(a)*r,midY+Math.sin(a)*r];
        poly([[midX,midY],point,[midX+Math.cos(a+.17)*r*.7,midY+Math.sin(a+.17)*r*.7]],colors[i%5]+"46",colors[i%5]);
      }
      dot(midX,midY,13,colors[0]);
    } else if (mode === "terra") {
      const relief = 14+56*t;
      for(let row=0;row<8;row++){
        const coords = Array.from({length:17},(_,i)=>[45+i*42,98+row*24+Math.sin(i*.67+row*.43)*relief*Math.sin(i/16*Math.PI)]);
        coords.slice(1).forEach(([x,y], i)=>line(coords[i][0],coords[i][1],x,y,colors[row%5],2));
      }
    } else if (mode === "blueprint") {
      for(let x=45;x<W;x+=32) line(x,22,x,H-22,"#75678c",.5);
      for(let y=22;y<H;y+=32) line(45,y,W-45,y,"#75678c",.5);
      const width=115+t*210;
      ctx.strokeStyle=colors[0]; ctx.lineWidth=3; ctx.strokeRect(midX-width/2,80,width,150);
      line(midX-width/2,152,midX+width/2,152,colors[1],2);
      line(midX,80,midX,230,colors[1],2);
      line(midX-width/2,263,midX+width/2,263,colors[0],2);
    } else if (mode === "exploded") {
      for(let i=0;i<5;i++){
        const y=95+i*(10+27*t);
        poly([[midX-143,y],[midX+19,y-38],[midX+154,y-3],[midX-14,y+38]],colors[i]+"55",colors[i]);
      }
    } else if (mode === "network") {
      const points=[[380,168],[146,98],[590,96],[523,246],[218,243],[680,163],[87,203]];
      const edges=[[0,1],[0,2],[0,3],[0,4],[1,4],[2,5],[1,6],[3,5],[2,3],[4,6],[3,4]];
      edges.slice(0,Math.ceil(t*edges.length)).forEach(([a,b])=>line(...points[a],...points[b],colors[a%5]+"ca",2));
      points.forEach(([x,y],i)=>dot(x,y,i?9:17,colors[i%5]));
    } else {
      for(let i=0;i<165;i++){
        const spreadX=45+((i*137)%673), spreadY=32+((i*43)%250);
        const a=i/165*Math.PI*2;
        const targetX=midX+190*Math.cos(a)**3, targetY=midY+105*Math.sin(a);
        dot(lerp(spreadX,targetX,t),lerp(spreadY,targetY,t),2+(i%5)*.24,colors[i%5]);
      }
    }
  }
  slider.addEventListener("input", paint);
  paint();
})();
