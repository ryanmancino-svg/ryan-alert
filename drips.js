(function(){
var cv=document.getElementById('c'),ctx=cv.getContext('2d'),cfg=window.DRIPS_CFG,B=cfg.bottom;
var q=new URLSearchParams(location.search),toff=+(q.get('t')||0);
function rnd(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function eo(x){x=Math.min(Math.max(x,0),1);return 1-Math.pow(1-x,3)}
function es(x){x=Math.min(Math.max(x,0),1);return x*x*(3-2*x)}
var SP=3.2,FD=2.6;
function drawDrip(d,t){
 var c0=t-cfg.start-d.delay; if(c0<0)return 0;
 var n=Math.floor(c0/d.period),c=c0-n*d.period,r=rnd(d.seed*977+n*131+7);
 var g=2.4*(.85+.3*r()),a=(d.acc||300)*(.8+.4*r()),s0=18+10*r(),dist=B-6-d.y;
 var run=Math.sqrt(2*Math.max(dist-s0,10)/a),run1=run,yD=0,v1=0,GG=d.grav||1900;if(d.detach){yD=d.y+dist*d.detach;run1=Math.sqrt(2*Math.max(yD-d.y-s0,10)/a);v1=a*run1;var d2=B-6-yD;run=run1+(-v1+Math.sqrt(v1*v1+2*GG*d2))/GG}var tI=g+run,tE=tI+SP+FD;
 if(c>tE)return 0;
 var al=c>tI+SP?1-(c-tI-SP)/FD:1, w=d.w, hy, rh, te=-1, nk=-1;
 if(c<g){var k=es(c/g);hy=d.y+s0*k;rh=w*(.22+.42*k)}
 else if(c<tI){var tau=c-g;if(d.detach&&tau>=run1){var t2=tau-run1;hy=yD+v1*t2+.5*GG*t2*t2;te=yD;nk=t2}else hy=d.y+s0+.5*a*tau*tau;rh=w*(.64-.12*(tau/run))*(1+.14*(d.merge||0));if(te>=0)rh=w*.85}
 else{hy=B-6;rh=0;if(d.detach)te=yD}
 var xw=function(y){return d.x+2.2*Math.sin((y-d.y)*.012+d.seed)};
 ctx.save();ctx.globalAlpha=al;ctx.fillStyle=cfg.color;
 ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowOffsetX=5;ctx.shadowOffsetY=6;ctx.shadowBlur=0;
 var ty=te>=0?te:hy;var y0=d.y-4;
 if(ty>y0+2){
  var L=[],R=[];
  for(var y=y0;y<ty;y+=9){var u=(y-y0)/(ty-y0),hw=w*(.30+.16*(1-u)),x=xw(y);L.push([x-hw,y]);R.push([x+hw,y])}
  ctx.beginPath();ctx.moveTo(L[0][0],L[0][1]);
  for(var i=1;i<L.length;i++)ctx.lineTo(L[i][0],L[i][1]);
  for(var i=R.length-1;i>=0;i--)ctx.lineTo(R[i][0],R[i][1]);
  ctx.closePath();ctx.fill();
 }
 if(nk>=0&&nk<.28){ctx.strokeStyle=cfg.color;ctx.lineWidth=Math.max(1,w*.34*(1-nk/.28));ctx.beginPath();ctx.moveTo(xw(ty),ty);ctx.lineTo(xw(hy),hy-rh);ctx.stroke()}
 if(rh>0){ctx.beginPath();ctx.arc(xw(hy),hy,rh,0,6.2832);ctx.fill();
  ctx.beginPath();ctx.moveTo(xw(hy)-rh*.8,hy-rh*.4);ctx.lineTo(xw(hy),hy-rh*3.2);ctx.lineTo(xw(hy)+rh*.8,hy-rh*.4);ctx.fill()}
 ctx.shadowColor='transparent';
 // riflesso
 if(ty>y0+10){ctx.strokeStyle='rgba(170,200,255,.38)';ctx.lineWidth=2;ctx.beginPath();
  for(var y=y0+6;y<ty-(te>=0?0:rh);y+=9){var u=(y-y0)/(ty-y0),x=xw(y)-w*(.30+.16*(1-u))*.45;if(y==y0+6)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
 if(c>=tI){
  var tt=c-tI,bx=xw(B),rx0=w*1.3,rxM=w*(5+3*r())*(1+.2*(d.merge||0)),rx=rx0+(rxM-rx0)*eo(tt/.5),ry=w*(.45+.5*eo(tt/.5)),cy=B-ry*.35;
  ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowOffsetX=4;ctx.shadowOffsetY=-3;
  ctx.beginPath();ctx.ellipse(bx,cy,rx,ry,0,0,6.2832);ctx.fill();
  ctx.beginPath();ctx.ellipse(bx-rx*.55,B-ry*.2,rx*.5,ry*.7,0,0,6.2832);ctx.fill();
  ctx.beginPath();ctx.ellipse(bx+rx*.6,B-ry*.2,rx*.45,ry*.6,0,0,6.2832);ctx.fill();
  ctx.shadowColor='transparent';
  var ns=6+Math.floor(r()*4);
  for(var i=0;i<ns;i++){var ang=-Math.PI*(.08+.84*r()),len=w*(1.6+3.2*r())*eo(tt/.18)*(1-.3*es((tt-.3)/1.2)),
   sx=bx+(r()-.5)*rx*.9,sy=B-ry*.3,tx=sx+Math.cos(ang)*len,ty=sy+Math.sin(ang)*len,nx=-Math.sin(ang)*w*.3,ny=Math.cos(ang)*w*.3;
   ctx.beginPath();ctx.moveTo(sx-nx,sy-ny);ctx.lineTo(tx,ty);ctx.lineTo(sx+nx,sy+ny);ctx.fill()}
  for(var i=0;i<6;i++){var vx=(r()-.5)*2*360,vy=-(260+460*r()),rad=w*(.16+.22*r()),px=bx+vx*tt,py=B-ry*.3+vy*tt+.5*1900*tt*tt;
   if(py<B-rad&&tt>0){ctx.beginPath();ctx.arc(px,py,rad,0,6.2832);ctx.fill()}}
 }
 ctx.restore();return al;
}

function clp(x){return x<0?0:x>1?1:x}
function drawAux(d,t,ma){
 var cs=t-cfg.start;if(cs<0||ma<=0)return;
 var n=Math.floor(cs/d.period),c=cs-n*d.period-d.delay;if(c<0)return;
 var r=rnd(d.seed*977+n*131+7),w=d.w;
 var g=d.grow*(.9+.2*r()),T=g+d.run*(.9+.2*r()),join=d.jx!==undefined,pp,rh;
 if(c<g){pp=.03*es(c/g);rh=w*(.2+.38*es(c/g))}
 else{var s=clp((c-g)/(T-g));pp=.03+.97*(join?es(s):eo(s));rh=w*.58;if(join&&c>T)rh*=1-es((c-T)/.3)}
 var pos=function(p){var wob=1.3*Math.sin(p*9+d.seed);
  if(join)return[d.x+(d.jx-d.x)*Math.pow(p,1.8)+wob,d.y+(d.jy-d.y)*Math.pow(p,.9)];
  return[d.x+wob,d.y+d.maxLen*p]};
 var L=[],R=[],N=26,hp=pos(pp);
 for(var i=0;i<=N;i++){var p=pp*i/N,q=pos(p),u=i/N,hw=w*(.26+.12*(1-u));L.push([q[0]-hw,q[1]]);R.push([q[0]+hw,q[1]])}
 ctx.save();ctx.globalAlpha=ma;ctx.fillStyle=cfg.color;ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowOffsetX=3;ctx.shadowOffsetY=4;ctx.shadowBlur=0;
 if(pp>.02){ctx.beginPath();ctx.moveTo(L[0][0],L[0][1]);for(i=1;i<L.length;i++)ctx.lineTo(L[i][0],L[i][1]);for(i=R.length-1;i>=0;i--)ctx.lineTo(R[i][0],R[i][1]);ctx.closePath();ctx.fill()}
 if(rh>.3){ctx.beginPath();ctx.arc(hp[0],hp[1],rh,0,6.2832);ctx.fill()}
 ctx.restore()}
function loop(){var t=performance.now()/1000+toff;ctx.clearRect(0,0,cv.width,cv.height);
 var al=[];for(var i=0;i<cfg.drips.length;i++)al.push(drawDrip(cfg.drips[i],t));if(cfg.aux&&cfg.aux.length){var ma;if(cfg.getMa)ma=cfg.getMa(t);else{var P=cfg.drips[0].period,cy=(((t-cfg.start)%P)+P)%P;ma=cy<cfg.drips[0].delay?1:al[0]}for(var j=0;j<cfg.aux.length;j++)drawAux(cfg.aux[j],t,ma)}if(window.onDripFrame)window.onDripFrame(t,al);requestAnimationFrame(loop)}
loop();
})();
