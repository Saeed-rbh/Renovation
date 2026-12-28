// The homepage tour: scrolling flies the camera through a series of photos,
// drawn on a canvas. Plain DOM code, started and stopped by HomeTour.jsx.
//
// Each step flies through a rectangle in one photo into the next one.
//   c    = framing centre of a photo
//   door = the rectangle to fly through; both are fractions of the photo
// The last step runs backwards: out of the upstairs window to the house.
// If a photo in public/home/ is replaced, re-measure its c and door.
export function startTour(film, cv) {
const pic={
 ext:{c:[.55,.56]},liv:{c:[.5,.5]},kit:{c:[.46,.5]},bath:{c:[.45,.52]}};
const steps=[
 {from:'ext',to:'liv',door:[.4,.56,.625,.727]},
 {from:'liv',to:'kit',door:[.38,.3,.69,.57]},
 {from:'kit',to:'bath',door:[.35,.155,.74,.5]},
 {from:'bath',to:'ext',door:[.588,.294,.742,.471],back:true}];
const last=steps.length,done=last+.12,span=last+.7;
const g=cv.getContext('2d'),off=document.createElement('canvas'),o=off.getContext('2d');
const $=s=>film.querySelector(s),caps=[...film.querySelectorAll('.hm-cap')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=0,cur=0,busy=false;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),ramp=(v,a,b)=>ease(clamp((v-a)/(b-a),0,1));
const own=(s,push)=>{const k=Math.max(W/s.w,H/s.h)*push;return{k,x:clamp(W/2-s.c[0]*s.w*k,W-s.w*k,0),y:clamp(H/2-s.c[1]*s.h*k,H-s.h*k,0)}};
const put=(ctx,s,r)=>ctx.drawImage(s.img,r.x,r.y,s.w*r.k,s.h*r.k);

function fly(a,b,door,t,pa,pb){
  const A=own(a,pa),B=own(b,pb),rw=(door[2]-door[0])*a.w,rh=(door[3]-door[1])*a.h,cx=(door[0]+door[2])/2*a.w,cy=(door[1]+door[3])/2*a.h;
  const k1=Math.max(W/rw,H/rh)*1.4,k=A.k*Math.pow(k1/A.k,t),q=(k-A.k)/(k1-A.k);
  const r={k,x:mix(A.x,W/2-cx*k1,q),y:mix(A.y,H/2-cy*k1,q)};
  put(g,a,r);
  const show=ramp(t,.12,.5);
  if(!show||!b.w)return;
  const x0=r.x+door[0]*a.w*k,x1=r.x+door[2]*a.w*k,y0=r.y+door[1]*a.h*k,y1=r.y+door[3]*a.h*k;
  // Scale and nudge the next photo so it always covers the visible part of the door.
  const z=Math.max(Math.pow(k/k1,.45),Math.min(1,Math.max((x1-x0)/W,(y1-y0)/H))),mx=(x0+x1)/2,my=(y0+y1)/2;
  const bw=b.w*B.k*z,bh=b.h*B.k*z,cover=(v,lo,hi,len)=>Math.min(lo,Math.max(hi-len,v));
  o.globalCompositeOperation='source-over';o.clearRect(0,0,W,H);
  put(o,b,{k:B.k*z,x:cover(mx+(B.x-W/2)*z,Math.max(x0,0),Math.min(x1,W),bw),y:cover(my+(B.y-H/2)*z,Math.max(y0,0),Math.min(y1,H),bh)});
  o.globalCompositeOperation='destination-in';
  for(const [p,e,v] of [[x0,x1,0],[y0,y1,1]]){
    const gr=v?o.createLinearGradient(0,p,0,e):o.createLinearGradient(p,0,e,0);
    gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.12,'#000');gr.addColorStop(.88,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');
    o.fillStyle=gr;o.fillRect(0,0,W,H);
  }
  g.globalAlpha=show;g.drawImage(off,0,0);g.globalAlpha=1;
}
function draw(p){
  const i=Math.floor(p),u=p-i,push=v=>still?1:1+.07*v;
  if(!W)return;
  if(i>=last){if(pic.ext.w)put(g,pic.ext,own(pic.ext,push(clamp(u,0,1))));return}
  const s=steps[i],a=pic[s.from],b=pic[s.to],t=still?+(u>.65):ramp(u,.3,1);
  if(!a.w)return;
  if(!t)put(g,a,own(a,push(u)));
  else if(!b.w)put(g,a,own(a,push(u)));
  else if(s.back)fly(b,a,s.door,1-t,1,push(u));
  else fly(a,b,s.door,t,push(u),1);
}
function paint(){
  const p=cur*span;
  draw(p);
  $('.hm-title').style.opacity=1-ramp(p,.1,.4);
  caps.forEach((c,i)=>{const on=ramp(p,i+.86,i+1.04),out=ramp(p,i+1.36,i+1.56);
    c.style.opacity=on*(1-out);c.style.transform=still?'':`translateY(${(1-on)*30-out*30}px)`});
  const e=ramp(p,done,done+.3);
  $('.hm-end').style.opacity=e;$('.hm-end').style.visibility=e>.02?'visible':'hidden';$('.hm-veil').style.opacity=e*.42;
  $('.hm-bar i').style.transform=`scaleX(${clamp(p/last,0,1)})`;
}
const goal=()=>clamp(-film.getBoundingClientRect().top/(film.offsetHeight-innerHeight),0,1);
let frame=0,stopped=false;
function tick(){
  const d=goal()-cur;cur=still||Math.abs(d)<.0004?goal():cur+d*.14;paint();
  if(cur!==goal())frame=requestAnimationFrame(tick);else busy=false;
}
function wake(){if(!busy){busy=true;frame=requestAnimationFrame(tick)}}
function size(){
  const r=Math.min(devicePixelRatio||1,1.75);W=Math.round(cv.clientWidth*r);H=Math.round(cv.clientHeight*r);
  if(!W||!H)return;
  cv.width=off.width=W;cv.height=off.height=H;paint();
}
const small=matchMedia('(max-width:760px)').matches?'-m':'';
for(const n in pic){const s=pic[n];s.img=new Image();s.img.onload=()=>{if(stopped)return;s.w=s.img.naturalWidth;s.h=s.img.naturalHeight;paint()};s.img.src=`/home/${n}${small}.jpg`}
addEventListener('scroll',wake,{passive:true});
const watch=new ResizeObserver(size);watch.observe(cv);
size();cur=goal();wake();
return ()=>{stopped=true;cancelAnimationFrame(frame);removeEventListener('scroll',wake);watch.disconnect()};
}
