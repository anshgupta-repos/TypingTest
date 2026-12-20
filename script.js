(function(){
const LIST="the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us keep tell more find here thing many very still hand high place small large end move right off need house world great little help line turn mean change open seem next begin close night real life few north white sea river light sound might while story learn plant cover food sun four between state never last city tree cross farm hard start".split(" ");
const MODES=[["time",15,"15 seconds"],["time",30,"30 seconds"],["time",60,"60 seconds"],["time",120,"2 minutes"],["words",10,"10 words"],["words",25,"25 words"],["words",50,"50 words"]];
const $=id=>document.getElementById(id);
const textEl=$("text"),inp=$("inp"),PAGE=24;
let mi=1,words=[],idx=0,cur="",hist=[],pageStart=0,prevVal="";
let started=false,finished=false,startT=0,timer=null,ticker=null,kTotal=0,kOk=0;
const mode=()=>MODES[mi][0],amount=()=>MODES[mi][1];

function ensure(n){while(words.length<n){let w;do{w=LIST[Math.floor(Math.random()*LIST.length)]}while(w===words[words.length-1]);words.push(w)}}
function render(){
  const end=Math.min(pageStart+PAGE,mode()==="words"?amount():Infinity);
  let h="";
  for(let i=pageStart;i<end;i++)h+=(i===idx?'<span class="cur">':"<span>")+words[i]+"</span> ";
  textEl.innerHTML=h;updateCount();
}
function correctChars(){
  let ok=0;
  for(let k=0;k<idx;k++){
    const t=hist[k],w=words[k];
    for(let j=0;j<w.length;j++)if(t[j]===w[j])ok++;
    if(t===w)ok++;
  }
  const w=words[idx]||"";
  for(let j=0;j<cur.length&&j<w.length;j++)if(cur[j]===w[j])ok++;
  return ok;
}
function updateCount(){
  const e=started?(performance.now()-startT)/1000:0;
  $("count").textContent=mode()==="time"?Math.max(0,Math.ceil(amount()-e))+"s":Math.floor(e)+"s   "+idx+"/"+amount();
}
function begin(){
  started=true;startT=performance.now();document.body.classList.add("running");
  if(mode()==="time")timer=setTimeout(finish,amount()*1000);
  ticker=setInterval(updateCount,250);
}
function finish(){
  if(finished)return;
  clearTimeout(timer);clearInterval(ticker);finished=true;
  document.body.classList.remove("running");
  const secs=mode()==="time"?amount():Math.max(1,(performance.now()-startT)/1000);
  $("rWpm").textContent=Math.round(correctChars()/5/(secs/60));
  $("rAcc").textContent=(kTotal?Math.round(kOk/kTotal*100):0)+"% accuracy";
  $("test").style.display="none";$("results").classList.add("show");
  $("again").focus();
}
function restart(){
  clearTimeout(timer);clearInterval(ticker);
  words=[];idx=0;cur="";hist=[];pageStart=0;prevVal="";started=false;finished=false;kTotal=0;kOk=0;
  document.body.classList.remove("running");
  ensure(mode()==="time"?PAGE*3:amount());
  document.querySelectorAll("#modes button").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.i===mi));
  inp.value="";render();
  $("results").classList.remove("show");$("test").style.display="";
  inp.focus();
}

inp.addEventListener("input",()=>{
  if(finished)return;
  const v=inp.value;
  if(!started){if(v.trim()===""){inp.value="";prevVal="";return}begin()}
  const sp=v.search(/\s/);
  if(sp===0){inp.value="";prevVal="";return}
  if(sp>0){
    const word=v.slice(0,sp);
    for(let j=prevVal.length;j<word.length;j++){kTotal++;if(word[j]===words[idx][j])kOk++}
    kTotal++;if(word===words[idx])kOk++;
    hist[idx]=word;idx++;cur="";prevVal="";inp.value="";
    if(mode()==="words"&&idx>=amount()){finish();return}
    if(mode()==="time")ensure(idx+PAGE*3);
    if(idx>=pageStart+PAGE)pageStart+=PAGE;
  }else{
    for(let j=prevVal.length;j<v.length;j++){kTotal++;if(v[j]===words[idx][j])kOk++}
    cur=v;prevVal=v;
    if(mode()==="words"&&idx===amount()-1&&cur===words[idx]){finish();return}
  }
  render();
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){restart();return}
  if(e.key==="Enter"&&finished&&document.activeElement!==$("again"))restart();
});
document.addEventListener("click",e=>{if(!finished&&!e.target.closest("button"))inp.focus()});
$("again").addEventListener("click",restart);
document.querySelectorAll("#modes button").forEach(b=>b.addEventListener("click",()=>{mi=+b.dataset.i;restart()}));
restart();
})();
