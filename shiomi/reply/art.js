function sea(a,b,cues){
let seed=2045,R=()=>((seed=seed*16807%2147483647)/2147483647),sin=Math.sin,cos=Math.cos;
let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900"><defs><radialGradient id="sky" cx="50%" cy="55%" r="65%"><stop stop-color="#c57c68"/><stop offset=".22" stop-color="#78405e"/><stop offset=".5" stop-color="#252648"/><stop offset="1" stop-color="#070f20"/></radialGradient><linearGradient id="o" x2="0" y2="1"><stop stop-color="#362849"/><stop offset="1" stop-color="#061528"/></linearGradient><radialGradient id="gl"><stop stop-color="#ffdea4"/><stop offset="1" stop-color="#ffba82" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#sky)"/>'
function circle(x,y,r,f,op=1){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" opacity="'+op+'"/>'}
for(let i=0;i<460;i++)circle(~~(R()*1600),~~(R()*460),R()*1.6,'#fff7d2',R())
circle(800,415,264,'url(#gl)');circle(800,415,126,'#ffe4b9')
s+='<rect y="470" width="1600" height="430" fill="url(#o)"/>'
for(let i=0;i<84;i++){
let y=470+i*5.6,p='',amp=2+i*.32
for(let x=-8;x<1612;x+=8)p+=(x==-8?'M':'L')+x+' '+Math.round(y+amp*(sin(x/95+i*.16)+.52*cos(x/44-i*.14)+.14*sin(x/13+i*.6)))
s+='<path d="'+p+'" fill="none" stroke="'+(i%4?'#74dbec':'#e1a7ef')+'" opacity="'+(.1+R()*.36)+'"/>'
for(let j=0;j<5;j++){let x=800+(R()-R())*(146+i*3);s+='<path d="M'+x+' '+(y+R()*4)+'h'+(3+R()*62)+'" stroke="#ffd7a4" stroke-width="'+(R()*3)+'" opacity="'+R()*(1-i/90)+'"/>'}
}
for(let k=0;k<2;k++){
let pts=cues.map((c,i)=>[170+i*180,(k?624:352)+58*sin(i*1.04+k*2.8)-(+[a,b][k][i]-1)*45])
s+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="#fff5db" stroke-opacity=".45" stroke-dasharray="3 7" stroke-width="2"/>'
pts.forEach(([x,y],i)=>{
let d=+[a,b][k][i],f='rgb('+cues[i].color+')',r=[14,25,37][d]
s+='<g class="beat'+i+'"><circle cx="'+x+'" cy="'+y+'" r="'+(r+9)+'" fill="none" stroke="'+f+'" stroke-width="2"/>'
if(d){circle(x,y,r*2.2,'url(#gl)',.48);circle(x,y,r,f);circle(x-r*.28,y-r*.38,r*.3,'#ffffff',.74);circle(x+r*.18,y+r*.3,r*.52,'#282047',.2)}
s+='</g>'
})
}
return s+'</svg>'
}
