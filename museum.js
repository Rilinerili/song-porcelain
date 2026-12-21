"use strict";

const pots = {
  cup: {
    ink: "#27867a", label: "#d2f3e7",
    title: "八方杯", glaze: "哥窑青釉", offset: 15, scale: .99, seed: 96,
    colors: ["#c9d3c2", "#b1c2b3", "#778f83"], edge: "#697f70",
    body: "M23 105 Q50 91 96 91 H145 Q194 92 216 105 L208 127 183 157 161 173 153 191 Q118 201 86 192 L78 174 54 156 31 127 Z",
    rims: [[120, 106, 96, 15]],
    lines: ["M33 130L79 171", "M62 127L92 174", "M179 127L148 174", "M208 129L163 170"],
    description: "从上往下看，杯口有八条边。手指沿着杯口比画一圈，数一数，能找到八个角吗？",
  },
  pear: {
    ink: "#c45878", label: "#ffdde8",
    title: "胆式瓶", glaze: "哥窑米色釉", offset: 10, scale: 1.02, seed: 3,
    colors: ["#e1d7bc", "#c7b58d", "#a68b60"], edge: "#917d5e",
    body: "M99 22 Q120 15 141 22 Q135 54 138 85 Q140 117 160 144 Q184 175 175 200 Q164 224 121 225 Q77 225 66 202 Q56 176 81 143 Q100 115 103 84 Q106 53 99 22Z",
    rims: [[120, 22, 21, 5]],
    lines: ["M80 212 Q120 228 161 211"],
    description: "看它细细的脖子和圆鼓鼓的肚子。古人觉得这个样子像悬着的胆囊，就叫它胆式瓶。",
  },
  bronze: {
    ink: "#986238", label: "#ffe1b8",
    title: "贯耳瓶", glaze: "哥窑青釉", offset: -13, scale: .99, seed: 62,
    colors: ["#e5d9ac", "#c6ac74", "#9b7a50"], edge: "#8f7651",
    body: "M72 33 Q72 18 83 17 Q120 11 157 17 Q168 18 168 32 L165 53 Q165 62 154 62 H143 L144 108 Q145 128 164 137 Q183 148 180 169 Q176 190 153 202 Q121 214 87 202 Q64 190 60 169 Q56 149 76 137 Q95 127 96 108 L98 62 H86 Q74 62 73 52Z",
    rims: [[120, 19, 44, 6]],
    lines: ["M74 45 Q119 54 167 45", "M89 59L89 32", "M150 59L150 32", "M73 175 Q120 189 171 175"],
    description: "瓶口两边各有一个小管子，像一对耳朵。小管上下是通的，所以叫「贯耳」。",
  },
  tripod: {
    ink: "#7c5ca6", label: "#e7dcfc",
    title: "三足樽式炉", glaze: "淡天青釉 · 弦纹", offset: -3, scale: 1.07, seed: 43,
    colors: ["#e0c998", "#bf9c62", "#836744"], edge: "#86623b",
    body: "M39 58 L37 25 Q37 14 43 14 Q50 13 51 24 L57 48 Q118 43 182 48 L188 23 Q189 13 196 14 Q203 14 203 24 L201 59 Q205 86 204 106 Q204 133 181 143 L175 199 Q172 208 160 207 Q153 207 151 198 L150 155 Q149 149 145 149 Q138 148 136 156 L131 216 Q130 225 118 226 Q107 225 106 215 L103 157 Q101 148 95 149 Q89 150 88 157 L85 198 Q84 207 76 207 Q65 207 63 199 L59 145 Q36 132 35 110 Q34 85 39 58Z",
    rims: [[120, 49, 68, 9]],
    lines: ["M38 67 Q119 84 201 67", "M37 77 Q119 94 202 77", "M39 116 Q120 139 200 116", "M46 126 Q120 150 192 126"],
    description: "先找一找它的三条腿，再看看肚子上横着的线。这些凸起的线叫「弦纹」，跟釉面上的细裂纹长得不一样。",
  },
  basin: {
    ink: "#387fa3", label: "#d4eeff",
    title: "海棠式花盆", glaze: "哥窑青釉", offset: 16, scale: 1.04, seed: 133,
    colors: ["#dddcc7", "#c1c4ae", "#939c88"], edge: "#858c78",
    body: "M23 101 Q25 92 46 92 Q70 79 100 87 Q119 92 140 87 Q170 79 194 92 Q215 92 218 101 L209 110 Q202 120 200 143 L196 170 Q196 178 190 178 L180 173 Q166 171 151 176 L137 177 Q128 180 124 190 Q120 198 114 190 Q110 180 100 178 L87 176 Q70 171 60 173 L48 179 Q41 179 40 171 L35 141 Q33 119 27 111 Z",
    rims: [[120, 99, 92, 14]],
    lines: ["M28 111 Q120 127 212 111", "M45 157 Q120 174 194 157"],
    description: "顺着盆口看一圈，边缘像花瓣一样弯弯曲曲。它的名字里就藏着一种花，叫海棠。",
  },
  stone: {
    ink: "#b25c4d", label: "#ffd9cc",
    title: "贯耳瓶", glaze: "哥窑青釉", offset: 7, scale: 1.04, seed: 24,
    colors: ["#e8d5a0", "#c6a36b", "#9c774b"], edge: "#8b6d49",
    body: "M77 29 Q76 23 86 21 Q120 16 155 21 Q165 23 163 29 L157 57 L169 58 Q174 59 173 65 L170 85 Q169 89 160 89 L152 86 Q152 101 162 122 Q177 150 174 170 Q172 192 154 203 L156 213 Q160 220 153 223 Q120 234 87 223 Q80 221 84 214 L86 203 Q68 192 66 169 Q64 147 79 120 Q89 100 89 86 L80 89 Q71 89 70 85 L67 65 Q67 59 73 58 L84 57Z",
    rims: [[120, 24, 41, 7]],
    lines: ["M79 36 Q119 47 161 36", "M82 89 Q120 101 159 89", "M86 203 Q118 214 154 203"],
    description: "你找到瓶颈两边的小耳朵了吗？再看看旁边那件贯耳瓶，哪一件的肚子更长？",
  },
  fish: {
    ink: "#478883", label: "#d4f0eb",
    title: "双鱼耳炉", glaze: "哥窑青釉", offset: 14, scale: 1.02, seed: 72,
    colors: ["#cbd4bf", "#adbeae", "#728a7d"], edge: "#707f70",
    body: "M39 94 Q61 83 121 84 Q175 83 200 93 L194 110 Q203 109 207 102 L215 109 Q228 112 229 125 L220 131 Q227 151 214 160 L200 160 Q192 177 165 185 L161 194 Q120 207 79 194 L75 185 Q52 177 41 162 L28 161 Q15 156 14 143 L20 132 12 125 Q13 114 25 110 L34 102 39 110Z",
    rims: [[120, 96, 81, 12]],
    lines: ["M41 115 Q120 134 199 115", "M18 132 Q31 131 42 147", "M221 132 Q209 131 197 147", "M76 184 Q121 198 165 184"],
    description: "炉子的两侧各有一只鱼形的小耳朵，所以叫双鱼耳炉。转到肚子上看，还能找到粗细不同的开片。",
  },
};
pots.official = {
  ...pots.stone, kiln: "guan", ink: "#307bd2", label: "#d7edff", colors: ["#d8e8d7", "#acc5b7", "#739386"], edge: "#759988", seed: 15,
};
function randomSource(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function clipCell(polygon, site, neighbor) {
  const nx = neighbor.x - site.x;
  const ny = neighbor.y - site.y;
  const midpoint = (neighbor.x ** 2 + neighbor.y ** 2 - site.x ** 2 - site.y ** 2) / 2;
  const result = [];
  let before = polygon[polygon.length - 1];
  let beforeValue = before.x * nx + before.y * ny - midpoint;
  for (const end of polygon) {
    const endValue = end.x * nx + end.y * ny - midpoint;
    if ((beforeValue <= 0) !== (endValue <= 0)) {
      const fraction = beforeValue / (beforeValue - endValue);
      result.push({x: before.x + (end.x - before.x) * fraction, y: before.y + (end.y - before.y) * fraction});
    }
    if (endValue <= 0) result.push(end);
    before = end;
    beforeValue = endValue;
  }
  return result;
}

function crackle(ctx, seed, size, stroke, opacity, thickness = 1) {
  const random = randomSource(seed);
  const sites = [];
  for (let y = -size; y < 240 + size; y += size) {
    for (let x = -size; x < 240 + size; x += size) {
      sites.push({x: x + size * (.15 + .7 * random()), y: y + size * (.15 + .7 * random())});
    }
  }
  ctx.save();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = (size > 20 ? .74 : .48) * thickness;
  ctx.lineJoin = "round";
  for (const site of sites) {
    if (site.x < -size / 2 || site.y < -size / 2 || site.x > 240 + size / 2 || site.y > 240 + size / 2) continue;
    let cell = [{x: -3, y: -3}, {x: 243, y: -3}, {x: 243, y: 243}, {x: -3, y: 243}];
    for (const other of sites) {
      if (!cell.length) break;
      if (site === other || Math.abs(site.x - other.x) > size * 2.4 || Math.abs(site.y - other.y) > size * 2.4) continue;
      cell = clipCell(cell, site, other);
    }
    if (cell.length < 3) continue;
    ctx.beginPath();
    ctx.moveTo(cell[0].x, cell[0].y);
    for (let i = 0; i < cell.length; i++) {
      const point = cell[i];
      const next = cell[(i + 1) % cell.length];
      const bend = Math.sin((point.x + next.x) * 1.18 + (point.y + next.y) * 1.27);
      ctx.quadraticCurveTo((point.x + next.x) / 2 + bend, (point.y + next.y) / 2 + bend * .8, next.x, next.y);
    }
    ctx.closePath();
    if (size > 20) {
      ctx.fillStyle = random() > .5 ? "#fff8de" : "#382716";
      ctx.globalAlpha = random() * .09;
      ctx.fill();
    }
    ctx.globalAlpha = opacity * (.7 + random() * .3);
    ctx.stroke();
  }
  ctx.restore();
}

const $ = selector => document.querySelector(selector);
const nav = $(".kiln-nav");
const posterSources = {};
const gePanels = $("#origin").innerHTML;
let selected;
let colors;
let stream;
for (const [id,k] of Object.entries(kilns)) {
  const [accent,bright,pale,...palette] = k.palette;
  k.order = k.items.map((item,i) => {
    const key = id === "ge" ? item : id+i;
    if (id !== "ge") {
      const [type,title,glaze,description] = item;
      pots[key] = {...(profiles[type] || pots[type]),title,glaze,description,
        seed:i*51+id.charCodeAt(0),offset:[10,3,-8,3,-5,4,9][i],scale: i===3 ? 1.06 : 1,
        colors:[pale,bright,accent],edge:accent,type};
    }
    Object.assign(pots[key],{ink:palette[[0,2,1,0,2,0,1][i]],label:pale,kiln:id});
    return key;
  });
  const tab = document.createElement("button");
  tab.type="button";
  tab.dataset.id=id;
  tab.style.cssText=`--color:${bright};--tint:${pale};--deep:${accent}`;
  tab.innerHTML=`<svg aria-hidden="true" viewBox="0 0 240 240"><path fill="currentColor" d="${(profiles[k.icon]||pots[k.icon]).body}"/></svg>${k.name}`;
  tab.addEventListener("click",()=> {
    if (selected === id) return;
    selectKiln(id);
    const url=new URL(location.href);
    url.searchParams.set("kiln",id);
    if (location.protocol!=="file:") history.replaceState(null,"",url);
  });
  nav.append(tab);
}

function drawPattern(ctx,id,seed) {
  const k=kilns[id];
  const gradient=ctx.createLinearGradient(20,10,210,240);
  const shades={
    ge:["#fff7de","#eddbb8","#dfbb84"],ding:["#fffcf2","#f7edcb","#e5c88d"],
    ru:["#d5f6ea","#a2cece","#82b6bd"],jun:["#82c7df","#8873c2","#df4186"],
    guan:["#d8effb","#a8dbec","#85b8dd"]
  }[id];
  shades.forEach((color,i)=>gradient.addColorStop(i/2,color));
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,240,240);
  if(id==="ge") {
    crackle(ctx,seed,22,k.lens[3],.75,1.7);
    crackle(ctx,seed+200,63,k.lens[1],.85,3.1);
  } else if(id==="ding") {
    petals(ctx,121,120,1.08,seed/7);
  } else if(id==="jun") {
    const rand=randomSource(seed);
    for(let i=0;i<23;i++){
      const x=rand()*240,y=rand()*240;
      const wash=ctx.createRadialGradient(x,y,0,x,y,35+rand()*55);
      const tint=["#df4e8e","#994799","#9bd6f7","#454aab"][i%4];
      wash.addColorStop(0,tint+"ca");
      wash.addColorStop(1,tint+"00");
      ctx.fillStyle=wash;
      ctx.fillRect(0,0,240,240);
    }
  } else crackle(ctx,seed,id==="ru"?21:65,k.lens[1],id==="ru" ? .54 : .76,id==="ru"?1.2:2.7);
  const rand=randomSource(seed+11);
  for(let i=0;i<6400;i++){
    ctx.fillStyle=i%2?"#ffffff55":"#3523361a";
    const r=.45+rand()**4*1.6;
    ctx.fillRect(rand()*240,rand()*240,r,r);
  }
}
function petals(ctx,x,y,scale,angle) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.scale(scale,scale);
  for (let layer=0;layer<2;layer++){
    for(let i=0;i<10;i++) {
      ctx.rotate(Math.PI/5);
      const petal=new Path2D("M0 -8Q-28 -33 -18 -59Q-14 -78 0 -96Q14 -78 18 -59Q28 -33 0 -8Z");
      ctx.fillStyle="#fff6daba";
      ctx.fill(petal);
      ctx.strokeStyle="#b88c4c";
      ctx.lineWidth=2.5;
      ctx.stroke(petal);
      ctx.stroke(new Path2D("M0 -8Q-5 -36 0 -72"));
    }
    ctx.rotate(Math.PI/10);
    ctx.scale(.56,.56);
  }
  ctx.restore();
}
function showLens(id) {
  const [a,c,b,d]=kilns[id].lens;
  const ctx=$("#lens-texture").getContext("2d");
  ctx.setTransform(2,0,0,2,0,0);
  drawPattern(ctx,id,613);
  $(".lens-art").setAttribute("aria-label",kilns[id].name+"纹理示意，"+a+"和"+b);
  $(".iron").innerHTML=`<i style="background:${c}"></i>${a}`;
  $(".silk").innerHTML=`<i style="background:${d}"></i>${b}`;
}

function makePotArt(pot) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 480;
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  ctx.scale(2, 2);
  const form = new Path2D(pot.body);
  const [light, middle, dark] = pot.colors;
  ctx.save();
  ctx.clip(form);
  const glaze = ctx.createLinearGradient(44, 15, 205, 225);
  glaze.addColorStop(0, light);
  glaze.addColorStop(.55, middle);
  glaze.addColorStop(1, dark);
  ctx.fillStyle = glaze;
  ctx.fillRect(0, 0, 240, 240);
  const shine = ctx.createRadialGradient(92, 97, 8, 114, 103, 130);
  shine.addColorStop(0, "#fffbed9c");
  shine.addColorStop(.39, "#fffdf144");
  shine.addColorStop(.72, "#ffffff03");
  shine.addColorStop(1, "#4631194a");
  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, 240, 240);
  if (pot.kiln==="ding" && pot.type!=="pillow") {
    petals(ctx,120,124,pot.type==="plate"?.86:.52,.23);
  } else if(pot.kiln==="jun"){
    drawPattern(ctx,"jun",pot.seed);
  } else if(pot.kiln==="ge"){
    crackle(ctx, pot.seed + 37, 15, "#986639", .40, 1.38);
    crackle(ctx, pot.seed, 29, pot.edge, .76, 1.48);
  } else crackle(ctx,pot.seed,pot.kiln==="ru"?13:42,pot.edge,.55,1.5);
  const random = randomSource(pot.seed);
  for (let i = 0; i < 3400; i++) {
    ctx.fillStyle = i % 2 ? "#fff9df29" : "#56402616";
    ctx.fillRect(random() * 240, random() * 240, .37 + random(), .55);
  }
  for (const line of pot.lines) {
    const detail = new Path2D(line);
    ctx.strokeStyle = "#4b3828ab";
    ctx.lineWidth = 2.4;
    ctx.stroke(detail);
    ctx.save();
    ctx.translate(0, 1.55);
    ctx.strokeStyle = "#fff4ce50";
    ctx.lineWidth = 1;
    ctx.stroke(detail);
    ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle = "#65503d59";
  ctx.lineWidth = 1;
  ctx.stroke(form);
  for (const [x, y, rx, ry] of pot.rims) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    const inner = ctx.createLinearGradient(x, y - ry, x, y + ry);
    inner.addColorStop(0, light);
    inner.addColorStop(.45, dark);
    inner.addColorStop(1, middle);
    ctx.fillStyle = inner;
    ctx.fill();
    ctx.strokeStyle = "#fbf5ddc7";
    ctx.lineWidth = 1.35;
    ctx.stroke();
  }
  return canvas;
}

const vesselClouds = new Map();
const animatedVessels = new Map();

function makeVesselCloud(pot) {
  const art = makePotArt(pot);
  const width = art.width;
  const pixels = art.getContext("2d").getImageData(0, 0, width, width).data;
  const random = randomSource(pot.seed + 479);
  const hues=kilns[pot.kiln]?.palette.slice(3) || [pot.ink,pot.ink,pot.ink];
  const tones=[pot.ink,hues[0],hues[1],hues[2]];
  const rgb=tones.map(tint=>[1,3,5].map(offset=>parseInt(tint.slice(offset,offset+2),16)));
  const groups = Array.from({length: 24}, (_, index) => ({
    color: `rgb(${rgb[Math.floor(index/6)].map(channel => Math.round(channel * (.60 + (index%6) * .08))).join(" ")})`,
    grains: [],
  }));
  const alpha = (x, y) => pixels[(y * width + x) * 4 + 3];
  for (let row = 9; row < width - 9; row += 4) {
    for (let col = 9; col < width - 9; col += 4) {
      const x = col + Math.floor(random() * 5) - 2;
      const y = row + Math.floor(random() * 5) - 2;
      const index = (y * width + x) * 4;
      if (pixels[index + 3] < 105) continue;
      const luma = (pixels[index] * .21 + pixels[index + 1] * .72 + pixels[index + 2] * .07) / 255;
      const rim = !alpha(x - 6, y) || !alpha(x + 6, y) || !alpha(x, y - 6) || !alpha(x, y + 6);
      const group = Math.round(Math.min(5, (luma ** 1.88) * 5 + (rim ? .94 : 0) + random() * 1.05));
      const bright = .27 + luma ** 1.62 * .98 + (rim ? .23 : 0);
      const grain = {x, y, alpha: Math.min(.99, bright), size: 1.42 + random() ** 2 * 2.1 + (rim ? .60 : 0)};
      grain.phase = random() * Math.PI * 2;
      grain.drift = rim ? 1 + random() * 4.1 : random() * 1.5;
      const tint=pot.kiln==="jun" ? 1+Math.min(2,Math.floor((y/width+.05*Math.cos(x*.04))*2.8+.12)) :
        rim || luma<.46 ? 1 : random()>.58 ? 2+(y>width*.51?1:0) : 0;
      groups[group+6*tint].grains.push(grain);
      if (rim && random() > .90) {
        const dx = x - width / 2;
        const dy = y - width / 2;
        groups[4].grains.push({
          x: x + (random() - .22) * dx * .34,
          y: y + (random() - .22) * dy * .27,
          alpha: .23 + random() * .37, size: .85 + random() * 1.7,
          phase: random() * Math.PI * 2, drift: 4 + random() * 9,
        });
      }
    }
  }
  const shade = document.createElement("canvas");
  shade.width = shade.height = width;
  const ctx = shade.getContext("2d", {willReadFrequently:true});
  ctx.filter = "blur(5px)";
  ctx.drawImage(art, 0, 0);
  ctx.filter = "none";
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = pot.label + "d0";
  ctx.fillRect(0, 0, width, width);
  // Bake the inner grains once. Keep the outer edge and drifting dust live.
  ctx.globalCompositeOperation="source-over";
  for (const group of groups) {
    ctx.fillStyle=group.color;
    group.grains=group.grains.filter(g=>{
      if(g.drift>1.5 || random()<.32) return true;
      ctx.globalAlpha=g.alpha*.88;
      ctx.fillRect(g.x,g.y,g.size,g.size);
      return false;
    });
  }
  // Broken lines of fine dots pick out the rim and decoration.
  ctx.setTransform(2,0,0,2,0,0);
  const body=new Path2D(pot.body);
  const accent=kilns[pot.kiln]?.palette[0] || pot.ink;
  ctx.lineCap="round";
  ctx.setLineDash([.2,2.8]);
  ctx.lineWidth=1.8;
  ctx.globalAlpha=.64;
  ctx.strokeStyle=accent;
  ctx.stroke(body);
  ctx.save();
  ctx.clip(body);
  if(pot.kiln==="ge" || pot.kiln==="guan") {
    crackle(ctx,pot.seed,pot.kiln==="ge"?29:42,accent,.48,1.6);
  } else if(pot.type==="plate"){
    ctx.globalAlpha=.82;
    petals(ctx,120,124,.86,.23);
  }
  ctx.restore();
  ctx.globalAlpha=.91;
  ctx.lineWidth=2.25;
  ctx.setLineDash([.25,3.2]);
  for(const line of pot.lines) ctx.stroke(new Path2D(line));
  for(const [x,y,rx,ry] of pot.rims){
    ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    ctx.stroke();
  }
  return {groups, shade};
}

function drawVessel({canvas, ctx, groups, shade, seed}, time) {
  const pulse = time * .77 + seed;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(shade, 0, 0);
  for (const {color, grains} of groups) {
    ctx.fillStyle = color;
    for (const grain of grains) {
      const phase = pulse + grain.phase;
      const sway = Math.sin(pulse * .72 + grain.y * .017) * 1.9;
      const x = grain.x + Math.sin(phase) * grain.drift + sway;
      const y = grain.y + Math.cos(phase * .74) * grain.drift * .62;
      ctx.globalAlpha = grain.alpha * (.86 + .14 * Math.sin(phase));
      ctx.fillRect(x, y, grain.size, grain.size);
    }
  }
  ctx.globalAlpha = 1;
}

function paintPot(canvas, key, animate = false) {
  const pot = pots[key];
  if (!vesselClouds.has(key)) vesselClouds.set(key, makeVesselCloud(pot));
  canvas.width = canvas.height = 480;
  const portrait = {canvas, ctx: canvas.getContext("2d", {willReadFrequently:true}), ...vesselClouds.get(key), seed: pot.seed};
  if (animate) animatedVessels.set(canvas, portrait);
  drawVessel(portrait, 0);
}

function renderVessels(time) {
  for (const portrait of animatedVessels.values()) drawVessel(portrait, time);
}

function dotSample(canvas, spacing, seed) {
  const ctx = canvas.getContext("2d");
  const {width, height} = canvas;
  const rgba = ctx.getImageData(0, 0, width, height).data;
  const random = randomSource(seed);
  ctx.save();
  ctx.resetTransform();
  ctx.clearRect(0, 0, width, height);
  for (let row = 0; row + spacing < height; row += spacing) {
    for (let col = 0; col + spacing < width; col += spacing) {
      const x = col + Math.floor(random() * spacing);
      const y = row + Math.floor(random() * spacing);
      const i = (y * width + x) * 4;
      if (rgba[i + 3] < 92) continue;
      const light = random() * .24 + .80;
      ctx.fillStyle = `rgb(${rgba[i] * light + 17} ${rgba[i + 1] * light + 25} ${rgba[i + 2] * light + 31})`;
      ctx.globalAlpha = .52 + random() * .45;
      const size = spacing * (.30 + random() * .47);
      ctx.fillRect(x, y, size, size);
    }
  }
  ctx.restore();
}



const dialog = document.querySelector("#artifact");
const photo = $("#artifact-photo");
const viewButtons = $("#views");
const note = $(".load-note");
let currentPot;

function changePhoto(record, index) {
  const [label, file] = record.views[index];
  for (const button of viewButtons.children) {
    button.setAttribute("aria-pressed", String(button.dataset.file===file));
  }
  note.textContent = "照片加载中…";
  photo.style.visibility = "hidden";
  photo.alt = record.title + " · " + label;
  photo.onload = () => {
    note.textContent = "";
    photo.style.visibility = "visible";
  };
  photo.onerror = () => { note.textContent = "照片未能加载，可打开下方图源查看。"; };
  photo.src = photoSources[file] || "./photos/" + file;
}

function showArtifact(key) {
  const pot = pots[key];
  const order = kilns[selected].order;
  currentPot = order.indexOf(key);
  const record = collection[selected][currentPot];
  $("#artifact-title").textContent = pot.title;
  $("#artifact-glaze").textContent = pot.glaze;
  $("#artifact-desc").textContent = record.description || pot.description;
  $("#photo-name").textContent = (record.related ? "同类实物 · " : "实物 · ") + record.title;
  const credit = $("#photo-source");
  credit.replaceChildren();
  for (const [label,url] of record.links) {
    if (credit.childNodes.length) credit.append(" · ");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    credit.append(link);
  }
  viewButtons.replaceChildren();
  viewButtons.hidden = record.views.length < 2;
  if (!viewButtons.hidden) {
    record.views.forEach(([label,file],i)=>{
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.dataset.file = file;
      button.onclick = ()=>changePhoto(record,i);
      viewButtons.append(button);
    });
  }
  changePhoto(record,0);
  $("#position").textContent = kilns[selected].name+"  "+(currentPot+1)+" / "+order.length;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function stepPot(dir) {
  const keys=kilns[selected].order;
  showArtifact(keys[(currentPot+dir+keys.length)%keys.length]);
}
$("#prev-pot").onclick = () => stepPot(-1);
$("#next-pot").onclick = () => stepPot(1);
dialog.addEventListener("keydown",event=>{
  if(event.key==="ArrowLeft" || event.key==="ArrowRight"){
    event.preventDefault();
    stepPot(event.key==="ArrowLeft" ? -1 : 1);
  }
});
dialog.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

function renderGallery(order,shapes){
  const objectList = document.querySelector("#objects");
  for (const key of order) {
    const pot = pots[key];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pot";
    button.style.setProperty("--label", pot.label);
    button.style.setProperty("--offset", pot.offset + "px");
    button.style.setProperty("--scale", pot.scale);
    button.innerHTML = '<span class="pot-visual"><canvas aria-hidden="true"></canvas></span><span class="pot-title"></span><span class="pot-glaze"></span>';
    button.querySelector(".pot-title").textContent = pot.title;
    button.querySelector(".pot-glaze").textContent = pot.glaze;
    button.addEventListener("click", () => showArtifact(key));
    paintPot(button.querySelector("canvas"), key, true);
    objectList.append(button);
  }

  const shapeIndex = document.querySelector("#shape-index");
  for (const [label, key] of shapes.map(([label,n])=>[label,order[n]])) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "查看" + pots[key].title);
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    button.append(canvas, label);
    button.addEventListener("click", () => showArtifact(key));
    paintPot(canvas, key);
    shapeIndex.append(button);
  }
}
function drawGeMap(){
  const map = document.querySelector("#map").getContext("2d");
  map.scale(2, 2);
  const region = new Path2D("M85 7L98 12 108 7 123 17 136 15 139 24 150 24 151 33 164 32 158 40 165 45 156 51 157 58 148 59 149 69 139 72 132 86 122 84 112 91 105 103 94 106 84 100 75 108 66 103 61 92 51 91 50 81 42 77 45 66 38 61 45 53 43 47 54 40 58 29 67 28 70 20 79 18Z");
  const mapFill = map.createLinearGradient(40, 0, 165, 105);
  mapFill.addColorStop(0, "#419a8b");
  mapFill.addColorStop(1, "#9e7bb4");
  map.fillStyle = mapFill;
  map.fill(region);
  map.strokeStyle = "#e4e1ef";
  map.lineWidth = .65;
  map.stroke(region);
  map.fillStyle = "#97b9cf";
  for (const [x, y, radius] of [[166, 35, 2], [171, 31, 2.3], [175, 37, 1.4], [168, 43, 1.6], [156, 64, 1.7], [151, 74, 1.3]]) {
    map.beginPath();
    map.arc(x, y, radius, 0, Math.PI * 2);
    map.fill();
  }
  dotSample(map.canvas, 4, 57);
  map.font = '12px "PingFang SC", system-ui, sans-serif';
  for (const [x, y, end, label] of [[105, 33, 120, "杭州"], [80, 83, 96, "龙泉"]]) {
    map.strokeStyle = "#715969";
    map.beginPath();
    map.moveTo(x, y);
    map.lineTo(x + 7, y - 8);
    map.lineTo(end, y - 8);
    map.stroke();
    map.fillStyle = "#98663d";
    map.beginPath();
    map.arc(x, y, 3, 0, Math.PI * 2);
    map.fill();
    map.fillStyle = "#393344";
    map.fillText(label, end + 4, y - 4);
  }
}
function renderClues(k) {
  const overview=$("#origin");
  overview.setAttribute("aria-label","寻找"+k.name+"的线索");
  if(selected==="ge"){
    overview.innerHTML=gePanels;
    drawGeMap();
    overview.querySelectorAll("canvas[data-pot]").forEach(canvas=>paintPot(canvas,canvas.dataset.pot));
    return;
  }
  const [from,to,place]=k.place;
  const [question,heads,...rows]=k.clues;
  const note=rows.pop();
  const [compare,a,b,hint]=k.compare;
  overview.innerHTML=`
    <article class="overview-panel location">
      <h2>它们在哪里烧成？</h2>
      <div class="place"><strong>${from}</strong><i></i><strong>${to}</strong></div>
      <p>${place}</p>
    </article>
    <article class="overview-panel origins">
      <h2>${question}</h2>
      <table><thead><tr>${heads.map(h=>'<th scope="col">'+h+'</th>').join("")}</tr></thead>
      <tbody>${rows.map(([title,x,y])=>`<tr><th scope="row">${title}</th><td>${x}</td><td>${y}</td></tr>`).join("")}</tbody></table><p>${note}</p>
    </article>
    <article class="overview-panel comparison">
      <h2>${compare}</h2>
      <div class="comparison-art">${[a,b].map(n=>`<figure><canvas aria-hidden="true"></canvas><figcaption>${pots[k.order[n]].title}</figcaption></figure>`).join("")}</div><p>${hint}</p>
    </article>`;
  overview.querySelectorAll("canvas").forEach((c,i)=>paintPot(c,k.order[[a,b][i]]));
}
function renderAtlas(k) {
  const strip=$(".chronology");
  strip.setAttribute("aria-label",k.name+"历史脉络");
  strip.style.gridTemplateColumns="repeat("+k.eras.length+", minmax(0,1fr))";
  strip.innerHTML=k.eras.map(([name,date],i)=>`<div style="--era:${colors[i%3]}"><strong>${name}</strong><span class="era-dates">${date}</span></div>`).join("");
  $(".history").innerHTML=k.eras.map(([name,,description])=>`<li><strong>${name}</strong><span>${description}</span></li>`).join("");
  const panels=document.querySelectorAll(".atlas-panel");
  panels[0].querySelector("h2").textContent=k.texture[0];
  [k.texture[1],k.coat,k.process,k.use].forEach((text,i)=>panels[i].querySelector("p").textContent=text);
  $(".swatches").innerHTML=k.glazes.split(" ").map(item=>{
    const [name,hex]=item.split(":");
    return `<div><i style="--glaze:#${hex}"></i><span>${name}</span></div>`;
  }).join("");
  const textures=$("#textures");
  textures.replaceChildren();
  for(let i=0;i<5;i++){
    const c=document.createElement("canvas");
    c.width=80;c.height=192;
    const ctx=c.getContext("2d", {willReadFrequently:true});
    ctx.translate(-i*34,-22);
    drawPattern(ctx,selected,231+i*43);
    textures.append(c);
  }
}
function selectKiln(id) {
  selected=id;
  const k=kilns[id];
  const [accent,bright,pale,...hues]=k.palette;
  colors=hues;
  stream=hues.map(color=>[1,3,5].map(index=>parseInt(color.slice(index,index+2),16)/255));
  for(const [key,value] of Object.entries({accent,bright,pale})) document.documentElement.style.setProperty("--"+key,value);
  for(const button of nav.children) button.setAttribute("aria-pressed",String(button.dataset.id===id));
  document.title="宋瓷雅韵 · "+k.name+"儿童馆";
  $(".intro-body").textContent=k.intro;
  $("#poster-open span").textContent="看"+k.name+"展板";
  $("#gallery-title").textContent=k.name+"的"+k.title;
  $(".gallery-scroll").scrollLeft=0;
  animatedVessels.clear();
  $("#objects").replaceChildren();
  $("#shape-index").replaceChildren();
  showLens(id);
  renderGallery(k.order,k.shapes);
  renderClues(k);
  renderAtlas(k);
  document.dispatchEvent(new Event("kilnchange"));
}

const poster=$("#poster");
const paper=$(".paper-scroll");
const sheet=paper.querySelector("img");
const zoom=$("#zoom");
function setZoom(enlarge,x=.5,y=.5){
  paper.classList.toggle("enlarged",enlarge);
  zoom.textContent=enlarge?"缩小":"放大";
  paper.scrollLeft=x*paper.scrollWidth-paper.clientWidth/2;
  paper.scrollTop=y*paper.scrollHeight-paper.clientHeight/2;
}
$("#poster-open").addEventListener("click",()=>{
  const label=kilns[selected].name+"信息可视化设计";
  $("#poster-name").textContent=label;
  sheet.alt=label+"原展板";
  sheet.src=posterSources[selected]||"./posters/"+selected+".jpg";
  poster.showModal();
  setZoom(false);
});
zoom.onclick=()=>setZoom(!paper.classList.contains("enlarged"));
sheet.onclick=event=>setZoom(!paper.classList.contains("enlarged"),event.offsetX/sheet.width,event.offsetY/sheet.height);
poster.querySelector(".close-dialog").onclick=()=>poster.close();
poster.addEventListener("click",event=>{if(event.target===poster)poster.close()});
const initialKiln=new URLSearchParams(location.search).get("kiln");
selectKiln(Object.prototype.hasOwnProperty.call(kilns,initialKiln)?initialKiln:"ge");

const process = document.querySelector("#process");
const steps = [
  ["选料", "M7 21L12 13 18 21ZM18 15L23 8 28 15ZM21 23L26 18 30 23Z"],
  ["练泥", "M7 19Q18 25 29 19M9 23Q18 29 27 23M10 16Q14 10 23 12Q27 15 23 17Q16 20 15 16"],
  ["制坯", "M7 25H29M11 13H25Q22 23 18 23Q14 23 11 13ZM11 13Q18 9 25 13"],
  ["修坯", "M8 24H27M10 21Q16 18 13 12H24Q21 18 25 21H10M22 12L28 7"],
  ["施釉", "M9 22Q18 27 27 22M8 17Q15 23 28 17M19 8Q14 14 19 15Q24 14 19 8"],
  ["烧成", "M19 7Q24 13 22 17Q25 16 26 14Q29 24 20 27Q10 28 11 20Q12 17 14 15Q14 20 17 20Q14 15 19 7Z"],
];
for (const [label, shape] of steps) {
  const item = document.createElement("li");
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 72;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.beginPath();
  ctx.arc(18, 18, 17, 0, Math.PI * 2);
  ctx.fillStyle = "#b8dbd0";
  ctx.fill();
  ctx.strokeStyle = "#354853";
  ctx.lineWidth = 1.15;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke(new Path2D(shape));
  dotSample(canvas, 2, label.codePointAt(0));
  item.append(canvas, label);
  process.append(item);
}

function fillCosmos() {
  const canvas = document.querySelector("#cosmos");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function sizeStars() {
    const {width, height} = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(1.75, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const random = randomSource(73741);
    const sky = [...colors,"#ab81cf","#609cc7"];
    const count = Math.min(940, Math.floor(width * height / 3330) + 61);
    for (let index = 0; index < count; index++) {
      const x = random() * width;
      const y = random() * height;
      const magnitude = random();
      const radius = .25 + magnitude ** 3 * 1.06;
      const tint = sky[Math.floor(random() * sky.length)];
      const intensity = (.10 + magnitude ** 2 * .58) * (.55 + random() * .45);

      if (magnitude > .95) {
        const halo = ctx.createRadialGradient(x, y, 0, x, y, radius * 6.7);
        halo.addColorStop(0, tint + "70");
        halo.addColorStop(.27, tint + "30");
        halo.addColorStop(1, tint + "00");
        ctx.globalAlpha = intensity * .73;
        ctx.fillStyle = halo;
        ctx.fillRect(x - radius * 7, y - radius * 7, radius * 14, radius * 14);
      }

      ctx.globalAlpha = intensity;
      ctx.fillStyle = tint;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (magnitude > .985) {
        ctx.globalAlpha = intensity * .44;
        ctx.fillRect(x - radius * 3.6, y - .26, radius * 7.2, .52);
        ctx.fillRect(x - .25, y - radius * 3.3, .50, radius * 6.6);
      }
    }
    ctx.globalAlpha = 1;
  }
  document.addEventListener("kilnchange",sizeStars);
  new ResizeObserver(sizeStars).observe(document.body);
  sizeStars();
}

fillCosmos();

const particleVertex = `
  attribute vec4 a_flow;
  attribute vec4 a_grain;
  uniform float u_time;
  uniform float u_dpr;
  uniform vec3 u_pointer;
  uniform vec3 u_tone0, u_tone1, u_tone2;
  varying vec3 v_color;
  varying float v_alpha;
  varying float v_softness;

  void main() {
    float phase = a_flow.x;
    float angle = a_flow.y;
    float spread = a_flow.z;
    float velocity = a_flow.w;
    float layer = a_grain.x;
    float shade = a_grain.y;
    float grain = a_grain.z;
    float flicker = a_grain.w;
    float t = u_time;

    float s = fract(phase + t * (0.019 + velocity * 0.025));
    float ch = s * 6.2831853;
    float drift = 0.47 * sin(t * 0.21 + ch * 0.59);
    float axis = 0.24 * sin(ch * 1.44 - 0.62 + drift)
               + 0.10 * sin(ch * 2.21 + 0.68 - drift)
               + 0.24 * (s - 0.47);
    float filament = smoothstep(0.73, 0.81, flicker) * (1.0 - smoothstep(0.67, 1.0, layer));
    float channel = floor(angle * 1.2732395);
    float threadedAngle = channel * 0.7853982 + (shade - 0.5) * 0.36;
    float turn = mix(angle, threadedAngle, filament) + ch * (2.09 + layer * 0.25)
               - t * (0.26 + velocity * 0.43) + 0.32 * sin(ch * 2.4 - t * 0.41);
    float breath = 0.80 + 0.20 * sin(ch * 1.76 - t * 0.42);
    float freeRadius = spread * (0.115 + layer * 0.65);
    float threadRadius = 0.061 + channel * 0.024 + freeRadius * 0.18;
    float radius = mix(freeRadius, threadRadius, filament) * breath;
    float depth = cos(turn) * radius + (shade - 0.5) * layer * 0.48;
    float front = clamp(0.5 + depth * 1.35, 0.0, 1.0);
    float x = mix(-1.13, 1.13, s) + depth * (s - 0.5) * 0.17;
    float y = axis + sin(turn) * radius + depth * 0.20
            + 0.042 * sin(ch * 3.1 + turn + t * 0.32) * (0.25 + layer)
            + (shade - 0.5) * layer * 0.29;
    vec2 delta = vec2(x, y) - u_pointer.xy;
    float eddy = exp(-dot(delta * vec2(1.38, 0.78), delta * vec2(1.38, 0.78)) * 15.0);
    x += (delta.x * 0.21 - delta.y * 0.18) * eddy * u_pointer.z;
    y += (delta.y * 0.38 + delta.x * 0.38) * eddy * u_pointer.z;
    gl_Position = vec4(x, y, 0.0, 1.0);

    float edge = smoothstep(0.008, 0.098, s) * (1.0 - smoothstep(0.902, 0.992, s));
    float twinkle = 0.80 + 0.20 * sin(flicker * 6.2831853 + t * (0.79 + velocity));
    float sparkle = step(0.982, grain);
    float size = 1.06 + pow(grain, 2.52) * (0.95 + front * 1.02) + sparkle * 0.96;
    gl_PointSize = max(1.0, size * u_dpr);
    vec3 cool = mix(u_tone0, u_tone1, smoothstep(0.13, 0.60, shade));
    vec3 undertone = mix(cool, u_tone2, smoothstep(0.37, 0.89, shade + 0.29 * (s - 0.53)));
    v_color = mix(undertone, vec3(0.98, 0.66, 0.24), sparkle * 0.50 + front * 0.14);
    float presence = (0.195 + front * 0.45) * (1.0 - layer * 0.46 + filament * 0.21);
    v_alpha = edge * twinkle * presence * (0.60 + grain * 0.40) + sparkle * 0.075 * edge;
    v_softness = clamp(layer * 0.7 + sparkle * 0.22, 0.0, 1.0);
  }
`;

const particleFragment = `
  precision mediump float;
  varying vec3 v_color;
  varying float v_alpha;
  varying float v_softness;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    float mask = 1.0 - smoothstep(mix(0.25, 0.08, v_softness), 1.0, d);
    gl_FragColor = vec4(v_color, mask * v_alpha);
  }
`;

function createPointRenderer(gl) {
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  const program = gl.createProgram();
  const vertex = compile(gl.VERTEX_SHADER, particleVertex);
  const fragment = compile(gl.FRAGMENT_SHADER, particleFragment);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);

  const count = 84000;
  const stride = 8;
  const data = new Float32Array(count * stride);
  const random = randomSource(260117);
  for (let index = 0; index < count; index++) {
    const region = random();
    const outer = random();
    const isAir = region > .96;
    const layer = isAir ? .98 : region > .72 ? .46 + outer * .49 : .04 + outer * .42;
    data.set([
      random(), random() * Math.PI * 2, (isAir ? 1.22 : .26) + random() * (isAir ? .61 : .99), random(),
      layer, random(), random(), random(),
    ], index * stride);
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  for (const [attribute, offset] of [["a_flow", 0], ["a_grain", 4]]) {
    const index = gl.getAttribLocation(program, attribute);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, 4, gl.FLOAT, false, stride * 4, offset * 4);
  }
  const time = gl.getUniformLocation(program, "u_time");
  const pixelRatio = gl.getUniformLocation(program, "u_dpr");
  const pointer = gl.getUniformLocation(program, "u_pointer");
  const tones = [0,1,2].map(i=>gl.getUniformLocation(program,"u_tone"+i));
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let visibleCount = count;
  return {
    resize(width, height, dpr) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.uniform1f(pixelRatio, dpr);
      visibleCount = Math.min(count, Math.round(5600 + width * height / 8.3));
    },
    draw(elapsed, position) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      tones.forEach((uniform,i)=>gl.uniform3fv(uniform,stream[i]));
      gl.uniform1f(time, elapsed);
      gl.uniform3f(pointer, position.x, position.y, position.force);
      gl.drawArrays(gl.POINTS, 0, visibleCount);
    },
  };
}

function createDustRenderer(canvas) {
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  const random = randomSource(260117);
  const tau = Math.PI * 2;
  const groups = [0,1,2,1].map(index => ({
    index,
    grains: Array.from({length: 4300}, () => ({
      phase: random(), turn: random() * tau, radius: .015 + random() ** 2.25 * .228,
      shade: random(), size: .66 + random() ** 2.7 * 1.66, speed: .019 + random() * .025,
    })),
  }));
  let w = 0;
  let h = 0;
  return {
    resize(width, height, dpr) {
      w = width;
      h = height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    draw(t, pointer) {
      ctx.clearRect(0, 0, w, h);
      for (const {index, grains} of groups) {
        ctx.fillStyle = colors[index];
        for (const grain of grains) {
          const s = (grain.phase + t * grain.speed) % 1;
          const x = s * 1.12 - .06;
          if (x <= 0 || x >= 1) continue;
          const ch = s * tau;
          const axis = .12 * Math.sin(ch * 1.44 - .62 + .47 * Math.sin(t * .21 + ch * .59))
            + .05 * Math.sin(ch * 2.21 + .68) + .12 * (s - .47);
          const turn = grain.turn + ch * 2.23 - t * .48;
          const breath = .8 + .2 * Math.sin(ch * 1.76 - t * .42);
          let y = axis + grain.radius * Math.sin(turn) * breath + .017 * Math.sin(ch * 3.1 + turn + t * .32);
          const distance = x * 2 - 1 - pointer.x;
          y += (y - pointer.y / 2) * .35 * Math.exp(-distance * distance * 25) * pointer.force;
          const edge = Math.min(1, x * 13, (1 - x) * 13);
          ctx.globalAlpha = edge * (.18 + grain.shade * .43);
          ctx.fillRect(x * w, (.5 - y) * h, grain.size, grain.size);
        }
      }
      ctx.globalAlpha = 1;
    },
  };
}

function startParticleField() {
  let canvas = document.querySelector("#particles");
  const motion = document.querySelector("#motion");
  const label = motion.querySelector(".motion-label");
  const track = canvas.parentElement;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = {x: 0, y: 0, force: 0};
  let targetForce = 0;
  let renderer = null;
  let time = 0;
  let previous = null;
  let previousPortrait = -1;
  let frame = null;
  let paused = reducedMotion.matches;
  let visible = true;

  function fallback() {
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    canvas = replacement;
    renderer = createDustRenderer(canvas);
  }

  const gl = canvas.getContext("webgl", {
    antialias: false, alpha: true, depth: false, preserveDrawingBuffer: true,
  });
  if (gl) {
    try {
      renderer = createPointRenderer(gl);
      canvas.addEventListener("webglcontextlost", () => { fallback(); resize(); }, {once: true});
    } catch {
      fallback();
    }
  } else {
    renderer = createDustRenderer(canvas);
  }

  function tick(now) {
    frame = null;
    const elapsed = previous === null ? 0 : Math.min(45, now - previous);
    previous = now;
    time += elapsed / 1000;
    pointer.force += (targetForce - pointer.force) * .055;
    if (visible) renderer.draw(time, pointer);
    if (time - previousPortrait >= .028) {
      if (visible) renderVessels(time);
      previousPortrait = time;
    }
    sync();
  }

  function sync() {
    if (!paused && visible && !dialog.open && !poster.open && !$("#adventure").open && !document.hidden) {
      if (frame === null) frame = requestAnimationFrame(tick);
    } else {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previous = null;
    }
  }

  function setPaused(value) {
    paused = value;
    motion.setAttribute("aria-pressed", String(paused));
    label.textContent = paused ? "播放粒子" : "暂停粒子";
    sync();
  }

  function resize() {
    const {width, height} = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    renderer.resize(width, height, dpr);
    renderer.draw(time, pointer);
  }

  new ResizeObserver(resize).observe(track);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(track);
  document.addEventListener("kilnchange",()=>renderer.draw(time,pointer));
  motion.addEventListener("click", () => setPaused(!paused));
  dialog.addEventListener("toggle", sync);
  poster.addEventListener("toggle", sync);
  $("#adventure").addEventListener("toggle", sync);
  reducedMotion.addEventListener("change", event => setPaused(event.matches));
  document.addEventListener("visibilitychange", sync);
  track.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const {left, top, width, height} = canvas.getBoundingClientRect();
    pointer.x = 2 * (event.clientX - left) / width - 1;
    pointer.y = 1 - 2 * (event.clientY - top) / height;
    targetForce = .85;
  });
  track.addEventListener("pointerleave", () => { targetForce = 0; });
  resize();
  motion.hidden = false;
  setPaused(paused);
}

startParticleField();
