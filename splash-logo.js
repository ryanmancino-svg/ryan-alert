(function(){
var A=window.SPLASH_ASSETS,w=A.w,h=A.h;
var names=['col','ta','mk','sp','hl'],data={},nl=0,ready=false;
names.forEach(function(n){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(im,0,0);data[n]=x.getImageData(0,0,w,h).data;if(++nl==names.length)init()};im.src=A[n]});
var cv=document.getElementById('lg'),ctx=cv.getContext('2d'),cA=document.createElement('canvas'),cB=document.createElement('canvas');
cv.width=cA.width=cB.width=w;cv.height=cA.height=cB.height=h;
var xA=cA.getContext('2d'),xB=cB.getContext('2d'),iA,iB,N1,N2,last=-1;
function clip(x){return x<0?0:x>1?1:x}function es(x){x=clip(x);return x*x*(3-2*x)}
function init(){var n=w*h,s=12345;function r(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
 N1=new Float32Array(n);N2=new Float32Array(n);for(var i=0;i<n;i++){N1[i]=r()*.8;N2[i]=r()*.8}
 iA=xA.createImageData(w,h);iB=xB.createImageData(w,h);ready=true}
function render(tc){
 var q=[clip((tc-.25)/.55),clip((tc-.55)/.55),clip((tc-.85)/.55)],u=clip((tc-1.2)/1.4);u=es(u)*.35+u*.65;
 var mk=data.mk,sp=data.sp,hl=data.hl,ta=data.ta,col=data.col,a=iA.data,b=iB.data;
 for(var p=0,i4=0;p<w*h;p++,i4+=4){
  var rm=0;
  for(var k=0;k<3;k++){var qk=q[k];if(qk<=0)continue;
   var s=sp[i4+k]/255;if(k%2)s=1-s;var cp=clip((qk*1.35-s)/.35);
   var core=mk[i4+k]/255*clip((cp-N1[p])*8),over=hl[i4+k]/255*.45*clip((cp-N2[p])*8);
   if(core>rm)rm=core;if(over>rm)rm=over}
  a[i4]=a[i4+1]=a[i4+2]=255;a[i4+3]=rm*255;
  var tm=ta[i4]/255,al=ta[i4+1]/255,x=u*1.02-tm,v=clip(x/.015)*al,f=clip(1-x/.07)*v*.55;
  b[i4]=col[i4]*(1-f)+158*f;b[i4+1]=col[i4+1]*(1-f)+200*f;b[i4+2]=col[i4+2]*(1-f)+255*f;b[i4+3]=v*255}
 xA.putImageData(iA,0,0);xB.putImageData(iB,0,0);
 ctx.clearRect(0,0,w,h);ctx.drawImage(cA,0,0);
 ctx.save();ctx.shadowColor='rgba(0,0,0,.9)';ctx.shadowOffsetX=4.6;ctx.shadowOffsetY=5.6;ctx.shadowBlur=1.5;ctx.drawImage(cB,0,0);ctx.restore()}
window.splashRender=function(tc){if(!ready)return;var key=tc<2.9?Math.round(tc*60):'done';if(key!==last){last=key;render(Math.min(tc,2.9))}};
window.splashReset=function(){last=-1};
})();
