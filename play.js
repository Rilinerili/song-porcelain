"use strict";
(() => {
  const quests = {
    ge: [6,[0,6,1],"哪件瓷器有两只小鱼耳朵？","看看肚子两边，有没有两条翘起的小鱼？","两条小鱼贴在炉子的两侧，就像一对耳朵。"],
    ding: [3,[3,2,5],"谁在偷偷趴着睡觉？","找找小朋友的脸和翘起来的脚。","小朋友趴着，背上刚好能枕着头。古人真的会用瓷器做枕头呢！"],
    ru: [2,[4,3,2],"哪只碗像一朵盛开的莲花？","沿着碗口看一圈，找找一瓣一瓣的花边。","沿着碗口用手指比画一下，你能数出几片花瓣？"],
    jun: [5,[0,5,4],"谁的脖子像长颈鹿一样长？","找一找，谁有圆肚皮和又细又长的脖子？","再看看瓶身，窑火给它染上了像晚霞一样的彩斑。"],
    guan: [4,[0,1,4],"谁的开口有四个角？","用手指隔空描一描，谁有四条直直的边？","方方的花盆也能用泥做出来。你想在里面种什么花？"]
  };
  const ids = Object.keys(quests);
  const shapes = {
    ge: "M13 23V10Q17 5 20 10V19H44V10Q48 5 51 10V23C57 32 54 43 47 46L46 55H39L38 48H36V58H28V48H26L25 55H18L17 46C10 43 7 32 13 23Z",
    ding: "M24 6H40L38 13C65 21 43 40 44 55Q32 60 20 55C21 40 -1 21 26 13Z",
    ru: "M23 6H41Q36 11 36 20C36 28 52 27 52 42Q52 51 44 54V58H20V54Q12 51 12 42C12 27 28 28 28 20Q28 11 23 6Z",
    jun: "M9 13Q32 8 55 13L49 20C47 25 56 29 55 37Q54 47 45 51V55Q32 58 19 55V51Q10 47 9 37C8 29 17 25 15 20Z",
    guan: "M20 7Q32 4 44 7V13H38V26Q38 30 49 32L54 41V51L45 57H19L10 51V41L15 32Q26 30 26 26V13H20Z"
  };
  function friend(id) {
    const [,color,light] = kilns[id].palette;
    return `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#643e34" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round">
      <path d="${shapes[id]}" fill="${color}"/>
      <g transform="translate(0 ${{ge:32,ding:30,ru:41,jun:34,guan:43}[id]})">
        <path d="M23 0v2M41 0v2M29 4q3 4 6 0" fill="none"/>
        <path d="M19 5h2m22 0h2" stroke="#ff887d" stroke-width="4"/>
        <path d="M20 -6q1-3 5-4" stroke="${light}"/>
      </g></svg>`;
  }
  for (const tab of nav.children) {
    const id=tab.dataset.id;
    tab.innerHTML=friend(id)+kilns[id].name;
  }
  const adventure=$("#adventure"), area=$("#play-area");
  const key="song-porcelain-stamps-v1";
  const earned=new Set();
  let saved=true;
  try {
    const list=JSON.parse(localStorage.getItem(key)||"[]");
    for(const id of ids) if(list.includes(id)) earned.add(id);
  } catch { saved=false; }
  function sync(){
    $("#tally").textContent=earned.size+"/5";
    $("#find").textContent="玩"+kilns[selected].name+"寻宝";
    for(const tab of nav.children) tab.classList.toggle("won",earned.has(tab.dataset.id));
  }
  sync();
  document.addEventListener("kilnchange",sync);
  function show(content){
    area.innerHTML=content;
    if(!adventure.open) adventure.showModal();
    adventure.scrollTop=0;
    $("#mission").focus({preventScroll:true});
  }
  function quiz(id){
    nav.querySelector('[data-id="'+id+'"]').click();
    const [answer, options, question, hint, info]=quests[id];
    const name=kilns[id].name;
    show(`<p class="tag">${name}寻宝 · 第 ${ids.indexOf(id)+1} 站</p>
      <h2 tabindex="-1" id="mission">${question}</h2>
      <div class="options">${options.map((i,n)=>{
        const file=collection[id][i].views[0][1];
        return `<button data-choice="${i}"><img src="${photoSources[file]||'./photos/'+file}" alt="${pots[kilns[id].order[i]].title}"><b>${'ABC'[n]}</b></button>`;
      }).join('')}</div><p class="tip" role="status">选一张照片，帮小瓷兔找到宝贝吧！</p>`);
    for(const btn of area.querySelectorAll("[data-choice]")){
      btn.onclick=()=>{
        if(Number(btn.dataset.choice)!==answer){
          btn.classList.add("tried");
          $(".tip").textContent="再找找！"+hint;
          return;
        }
        earned.add(id);
        try {localStorage.setItem(key,JSON.stringify([...earned]));} catch {saved=false;}
        sync();
        const next=ids.find(k=>!earned.has(k));
        show(`<div class="prize">${friend(id)}</div>
          <p class="tag">获得${name}印章 · ${earned.size}/5</p>
          <h2 tabindex="-1" id="mission">找到啦！是${pots[kilns[id].order[answer]].title}</h2>
          <p class="tip">${info}</p><button class="toy seek" id="continue">${next?'下一站 · '+kilns[next].name:'查看我的五枚印章'}</button>`);
        $("#continue").onclick=()=> next ? quiz(next) : album();
      };
    }
  }
  function album(){
    show(`<p class="tag">我的印章 · ${earned.size}/5</p>
      <h2 tabindex="-1" id="mission">${earned.size===5?'恭喜你，宋瓷小达人！':'还差 '+(5-earned.size)+' 枚就集齐啦！'}</h2>
      <div class="badges">${ids.map(id=>`<button data-stamp="${id}" style="--tint:${kilns[id].palette[2]}" class="${earned.has(id)?'collected':''}">${friend(id)}${kilns[id].name}<small>${earned.has(id)?'已收集':'去寻宝'}</small></button>`).join('')}</div>
      <p class="tip">点一枚印章就能玩。${saved?'进度保存在这个浏览器里。':'这次只能在当前页面保留进度。'}</p>`);
    for (const btn of area.querySelectorAll("[data-stamp]")) btn.onclick=()=>quiz(btn.dataset.stamp);
  }
  $("#album").onclick=album;
  document.querySelectorAll("[data-start]").forEach(btn=>btn.onclick=()=>quiz(selected));
  adventure.querySelector(".close-dialog").onclick=()=>adventure.close();
  adventure.onclick=e=>{if(e.target===adventure)adventure.close();};
  const guide=$(".guide"), bubble=$(".speech");
  let timer, greeting=0;
  guide.onclick=()=>{
    clearTimeout(timer);
    bubble.textContent=["你好呀！我是小瓷兔！","点点小瓷器，看看它的真面目！","一起收集五枚印章吧！"][greeting++%3];
    bubble.hidden=false;
    timer=setTimeout(()=>bubble.hidden=true,3200);
  };
})();
