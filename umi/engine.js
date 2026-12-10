"use strict";
/* DANDANGO 海の理（うみのびん・潮見で共有） */
const N=32;
/* ---------- ことばの色 ---------- */
const LEX=[
 [/海|うみ|波|なみ|マリン/,{h:192,s:.62,v:.86,k:"c",c:"wave",m:0}],
 [/空|そら|青空/,{h:205,s:.45,v:.95,k:"c",c:null,m:1}],
 [/夜|よる|星|ほし|宇宙|うちゅう/,{h:262,s:.5,v:.62,k:"c",c:"star",m:0}],
 [/月|つき/,{h:48,s:.25,v:.97,k:"p",c:"moon",m:0}],
 [/花|はな|桜|さくら|ひまわり/,{h:338,s:.42,v:.98,k:"c",c:"flower",m:1}],
 [/雪|ゆき|冬|ふゆ|白|しろ/,{h:210,s:.04,v:.99,k:"p",c:null,m:0}],
 [/太陽|たいよう|夏|なつ|晴れ|はれ/,{h:38,s:.78,v:.99,k:"c",c:"sun",m:1}],
 [/森|もり|木|緑|みどり|草|くさ|葉/,{h:128,s:.42,v:.72,k:"c",c:"leaf",m:0}],
 [/ママ|まま|お母さん|おかあさん|母|パパ|ぱぱ|お父さん|父|家族|かぞく|ばあ|じい/,{h:22,s:.3,v:.97,k:"p",c:"heart",m:1}],
 [/ありがと|すき|好き|大好き|だいすき|愛|あい|ラブ/,{h:345,s:.6,v:.99,k:"c",c:"heart",m:1}],
 [/悲し|かなし|さみし|寂し|涙|なみだ|泣/,{h:218,s:.5,v:.66,k:"c",c:"drop",m:-1}],
 [/嬉し|うれし|楽し|たのし|わくわく|笑/,{h:52,s:.7,v:.99,k:"c",c:"star",m:1}],
 [/ドラム|ビート|音|おと|リズム|歌|うた|ライブ|裏拍/,{h:300,s:.35,v:.8,k:"m",c:"note",m:1}],
 [/うさぎ|ウサギ|兎/,{h:330,s:.12,v:.99,k:"p",c:"bunny",m:1}],
 [/ねこ|ネコ|猫|いぬ|イヌ|犬/,{h:30,s:.35,v:.9,k:"c",c:"paw",m:1}],
 [/団子|だんご|ダンゴ|だんだん|DANDAN/i,{h:350,s:.28,v:.98,k:"p",c:"dango",m:1}],
 [/誕生日|たんじょうび|おめでと|お祝い|虹|にじ/,{h:0,s:0,v:1,k:"r",c:"star",m:1}],
 [/雨|あめ|くもり|曇/,{h:205,s:.18,v:.7,k:"c",c:"drop",m:-1}],
 [/金|きん|ゴールド|宝/,{h:44,s:.55,v:.9,k:"m",c:"star",m:1}],
 [/銀|ぎん|シルバー/,{h:220,s:.05,v:.82,k:"m",c:null,m:0}],
 [/ピンク|ぴんく|桃|もも|ラムネ/,{h:340,s:.45,v:.99,k:"c",c:null,m:1}],
 [/赤|あか|いちご|苺/,{h:352,s:.7,v:.9,k:"c",c:null,m:1}],
 [/紫|むらさき|ラベンダー/,{h:272,s:.42,v:.85,k:"c",c:null,m:0}],
 [/黄|きいろ|レモン/,{h:54,s:.7,v:.99,k:"c",c:null,m:1}]
];
const CHARM={star:"★",heart:"♥",flower:"✿",moon:"☾",sun:"✺",leaf:"❦",drop:"◆",note:"♪",bunny:"✧",paw:"✦",dango:"◎",wave:"〰"};

/* 海の記憶（どこからか流れてくる） */
const LORE=[
 {t:"まだ名前のない色を、ここに置いていきます"},{t:"雨の音を三つ数えたら、輪がほどけた"},
 {t:"2045年の海から。そちらは、まだ静かですか"},{t:"ドラムの裏拍に、ちいさな星がひとつ"},
 {t:"だんだん、近づいてくる"},{t:"この輪をひろった人へ。きょうは、いい音がしましたか"},
 {t:"わすれた歌のつづきは、波がおぼえている"},{t:"ありがとうを言いそびれた日の色"},
 {t:"夏の終わりの、ラムネのびん"},{t:"ひとつだけの輪は、だれのものでもなかった"},
 {t:"どこかで誰かが、同じことばを流した"},{t:"星を八つ。そのあとに、金色をひとつ"},
 {t:"きみの手首で、また鳴ってほしい"},{t:"虹の色は、ぜんぶ海から借りてきた"},
 {t:"月が星を拾う。波が音を運ぶ。花が海へ帰る。",a:[0,5,8,13,16,21,24,29],name:"星を拾う月"},
 {t:"うまくいかなかった一粒も、明日の音になる。できた一粒を、まだ会ったことのない誰かへ。",a:[0,8,16,24],name:"明日の音"},
 {t:"月のない夜にだけ、紫は鳴る",night:1},{t:"ここまで来たら、もう戻らなくていい",night:1},
 {t:"海の底で、ビートがまだ鳴っている",night:1},{t:"眠れない夜のための、銀色の輪",night:1}
];

function hsv(h,s,v){h=((h%360)+360)%360;const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};const t=x=>Math.round(x*255).toString(16).padStart(2,"0");return "#"+t(f(5))+t(f(3))+t(f(1))}
function hexHsv(hex){const r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx===r)h=60*(((g-b)/d)%6);else if(mx===g)h=60*((b-r)/d+2);else h=60*((r-g)/d+4)}return {h:(h+360)%360,s:mx?d/mx:0,v:mx}}
function hash(str){let x=2166136261;for(const ch of str){x^=ch.codePointAt(0);x=Math.imul(x,16777619)}return x>>>0}
function rng(seed){return()=>{seed=(seed+0x6D2B79F5)>>>0;let t=seed;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function chunks(text){
 const t=text.trim();if(!t)return[];
 let parts=t.split(/[\s、。,.!！?？・\n]+/).filter(Boolean);
 if(parts.length===1&&[...t].length>4){
  const kind=c=>/[一-鿿々]/.test(c)?"k":/[぀-ゟ]/.test(c)?"h":/[゠-ヿ]/.test(c)?"K":"o";
  parts=[];let cur="",pk="";
  for(const c of t){const k=kind(c);if(cur&&k!==pk&&!(pk==="k"&&k==="h"&&[...cur].length<2)){parts.push(cur);cur=""}cur+=c;pk=k}
  if(cur)parts.push(cur);
  const m=[];for(const p of parts){if(m.length&&[...p].length===1&&/^[぀-ゟ]$/.test(p))m[m.length-1]+=p;else m.push(p)}parts=m;
 }
 return parts.slice(0,8);
}
function tokenize(text){return chunks(text).map(w=>{for(const[re,tk] of LEX){if(re.test(w))return{w,...tk,hit:true}}
 const x=hash(w);return{w,h:x%360,s:.32+((x>>>9)%30)/100,v:.86+((x>>>3)%12)/100,k:["c","c","p","m"][(x>>>5)%4],c:null,m:0,hit:false}})}
function build(text,accents,hops){
 text=(text||"").trim();let toks=tokenize(text||"だんだん");if(!toks.length)toks=tokenize("だんだん");const R=rng(hash(text||"dandan"));
 const lens=toks.map(t=>Math.max(1,[...t.w].length)),tot=lens.reduce((a,b)=>a+b,0);
 let alloc=lens.map(l=>Math.max(3,Math.round(l/tot*N))),sum=alloc.reduce((a,b)=>a+b,0);
 while(sum>N){const i=alloc.indexOf(Math.max(...alloc));alloc[i]--;sum--}
 while(sum<N){alloc[sum%alloc.length]++;sum++}
 const deep=Math.min(.3,(hops||0)*.07),beads=[];
 toks.forEach((t,ti)=>{for(let j=0;j<alloc[ti];j++){
  const last=j===alloc[ti]-1&&toks.length>1;let b;
  if(j===0)b={hex:hsv(t.h,Math.min(1,t.s+.08+deep),t.v*.97),k:t.k==="r"?"c":t.k,big:true,charm:t.c};
  else if(last)b={hex:t.v>.9&&t.s<.2?"#d8c58f":"#e6e3ee",k:"m",big:false};
  else{let h=t.h+(R()-.5)*26,s=t.s,v=t.v,k=t.k;
   if(t.k==="r"){h=(t.h+j*47)%360;s=.5;v=.98;k="c"}
   else if(j%3===2){k=t.k==="m"?"p":(t.k==="p"?"c":"p");s=s*.45;v=Math.min(1,v+.06)}
   b={hex:hsv(h,Math.max(0,Math.min(1,s+deep)),Math.max(.35,Math.min(1,v))),k,big:false}}
  beads.push(b)}});
 // 手をわたった印：金の粒
 for(let i=0;i<Math.min(4,hops||0);i++){const at=(N-1-i*8+N)%N;beads[at]={hex:"#e8c27a",k:"m",big:false,mark:true}}
 (accents||[]).forEach(i=>{if(beads[i])beads[i].big=!beads[i].big});
 const mood=toks.reduce((a,t)=>a+t.m,0),groups=new Set(toks.filter(t=>t.k!=="m"&&t.s>.15).map(t=>Math.floor(((t.h+15)%360)/60)));
 return{toks,beads,bpm:mood>0?112:mood<0?78:96,mood,rainbow:groups.size>=5||toks.some(t=>t.k==="r")};
}


/* 潮の八音：海の時報（16分音符の位置, GM音色, 音高, 強さ） */
const SHIO_HACHION=[[0,10,62,84],[4,12,62,91],[8,10,62,86],[12,9,60,88],[16,12,67,84],[20,12,69,83],[24,9,64,85],[28,10,60,78]];

/* 句読点で区切って行に詰める */
function wrapJa(t,per,max){const segs=(t||"").match(/[^、。！？!?]+[、。！？!?]?/g)||[];const L=[];let cur="";
 for(const s of segs){if(cur&&[...cur+s].length>per){L.push(cur);cur=""}cur+=s;while([...cur].length>per){L.push([...cur].slice(0,per).join(""));cur=[...cur].slice(per).join("")}}
 if(cur)L.push(cur);return L.slice(0,max||3)}
