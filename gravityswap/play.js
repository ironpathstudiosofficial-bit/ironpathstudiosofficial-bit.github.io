// A tiny taste of the game: tap to flip gravity, and after ten seconds the rule changes.
(function(){
var c=document.getElementById('toy'),g=c.getContext('2d'),say=document.getElementById('rule'),far=document.getElementById('far'),R=[['Tap','Tap to flip gravity'],['Hold','Hold to stay on the ceiling, let go to fall'],['Release','Gravity flips when you let go']];
var W,H,on=false,over=false,t=0,x=0,y=1,to=1,rot=0,spikes=[],next=0,rule=0,down=false,last=0,best=0;
function size(){var d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);draw()}
function start(){on=true;over=false;t=0;x=0;y=to=1;rot=0;rule=0;spikes=[];next=700;last=0;say.textContent=R[0][1];requestAnimationFrame(step)}
function flip(d){to=d===undefined?-to:d}
function press(){if(down)return;down=true;if(!on){start();return}if(rule===0)flip();else if(rule===1)flip(-1)}
function lift(){if(!down)return;down=false;if(!on)return;if(rule===1)flip(1);else if(rule===2&&t>0.2)flip()}
function step(n){if(!on)return;var dt=last?Math.min((n-last)/1000,.04):0;last=n;t+=dt;var v=290+Math.min(t*4,150);x+=v*dt;
 var r=Math.floor(t/10)%3,left=10-t%10;if(r!==rule){rule=r;if(r===1)to=down?-1:1}say.textContent=left<2&&t>1?'Next rule in '+Math.ceil(left)+': '+R[(rule+1)%3][0]:R[rule][1];far.textContent=Math.floor(x/50)+' m';
 y+=Math.sign(to-y)*Math.min(Math.abs(to-y),dt*8.5);rot+=((to<0?Math.PI:0)-rot)*Math.min(1,dt*14);
 while(next<x+W+200){spikes.push({x:next,s:Math.random()<.5?-1:1,n:Math.random()<.35?2:1});next+=v*(.95+Math.random()*.6)}
 spikes=spikes.filter(function(s){return s.x>x-200});
 var px=x+cx(),q=S();spikes.forEach(function(s){var a=s.x-q*.34,b=s.x+s.n*30+q*.34;if(px>a&&px<b&&y*s.s>.5)over=true});
 if(over){on=false;best=Math.max(best,Math.floor(x/50));say.textContent='Crash. Tap to try again';far.textContent=Math.floor(x/50)+' m, best '+best+' m'}
 draw();if(on)requestAnimationFrame(step)}
function S(){return Math.max(46,Math.min(64,H*.17))}function cx(){return Math.max(70,W*.2)}
function draw(){if(!W)return;g.clearRect(0,0,W,H);var i,s=S(),o=x*.3;
 for(i=0;i<W/90+3;i++){var k=Math.floor(o/90)+i,h=40+((k*7919)%97)*(H/260),bx=k*90-o;g.fillStyle='#ffffff0d';g.fillRect(bx,H-h,70,h);g.fillStyle=k%3?'#29dcff2e':'#ff5cc62e';g.fillRect(bx+14,H-h+14,8,12);g.fillRect(bx+38,H-h+14,8,12)}
 spikes.forEach(function(q){for(var j=0;j<q.n;j++){var a=q.x-x+j*30,b=q.s>0?H:0;g.fillStyle='#ff5a78';g.beginPath();g.moveTo(a,b);g.lineTo(a+15,b-q.s*42);g.lineTo(a+30,b);g.fill()}});
 var Y=H/2+y*(H/2-s/2);g.save();g.translate(cx(),Y);g.rotate(rot);box(-s/2,-s/2,s,s,s*.26,'#4b4a78');box(-s/2+2,-s/2,s-4,s-5,s*.24,'#f3f6ff');
 [-.2,.2].forEach(function(e){dot(e*s,-.06*s,.2*s,'#6b6a93');dot(e*s,-.06*s,.175*s,'#fff');dot(e*s+.05*s,-.04*s,.1*s,'#17b4e8');dot(e*s+.05*s,-.04*s,.055*s,'#1a1030')});dot(0,over?.26*s:.24*s,over?.09*s:.055*s,'#1a1030');g.restore();
 if(!on&&!over){g.fillStyle='#fff';g.font='400 '+Math.min(44,W/11)+'px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Tap to play',W*.56,H/2)}}
function box(a,b,w,h,r,f){g.fillStyle=f;g.beginPath();if(g.roundRect)g.roundRect(a,b,w,h,r);else g.rect(a,b,w,h);g.fill()}function dot(a,b,r,f){g.fillStyle=f;g.beginPath();g.arc(a,b,r,0,7);g.fill()}
c.addEventListener('pointerdown',function(e){e.preventDefault();c.focus({preventScroll:true,focusVisible:false});press()});addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
c.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press()}else if(e.key===' ')e.preventDefault()});c.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')lift()});
addEventListener('resize',size);size();if(document.fonts)document.fonts.load('400 40px "Lilita One"').then(draw);
})();
