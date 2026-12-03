function l(r,e,n,t){let i=Math.hypot(r,e);return n<=0||i<=n*t?{x:0,y:0}:{x:r/i,y:-e/i}}var h=.6;function p(r,e,n,t,i=h){let o=n>0?Math.hypot(r,e)/n:0;return o<=t||i<=t?0:Math.min(1,(o-t)/(i-t))}function c(r,e,n){let t=Math.hypot(r,e);return t<=n||t===0?{x:r,y:e}:{x:r/t*n,y:e/t*n}}var d=(r,e,n)=>`
.${r}-stick {
  position: absolute; bottom: calc(max(14px, env(safe-area-inset-bottom)) + 10px);
  ${n}: calc(max(14px, env(safe-area-inset-${n})) + 10px);
  width: ${e}px; height: ${e}px; border-radius: 50%; box-sizing: border-box;
  background: rgba(248, 251, 247, .22); border: 3px solid rgba(248, 251, 247, .7);
  box-shadow: 0 0 0 2px rgba(35, 50, 59, .35), inset 0 0 18px rgba(35, 50, 59, .25);
  pointer-events: auto; touch-action: none; z-index: 5;
}
.${r}-stick[hidden] { display: none; }
.${r}-stick-knob {
  position: absolute; left: 50%; top: 50%; width: ${Math.round(e*.44)}px; height: ${Math.round(e*.44)}px;
  margin: -${Math.round(e*.22)}px 0 0 -${Math.round(e*.22)}px; border-radius: 50%;
  background: rgba(248, 251, 247, .92); border: 3px solid #23323b; box-shadow: 0 3px 0 #23323b;
  pointer-events: none; transition: transform .08s;
}
.${r}-stick.${r}-active .${r}-stick-knob { transition: none; }
`;var a=class{element=document.createElement(`div`);knob=document.createElement(`div`);style=document.createElement(`style`);prefix;deadZone;pointer=null;current={x:0,y:0};push=0;constructor(e,{side:n=`right`,prefix:t=`js`,size:i=132,deadZone:o=.25}={}){this.prefix=t,this.deadZone=o,this.style.textContent=d(t,i,n),this.element.className=`${t}-stick`,this.element.setAttribute(`aria-hidden`,`true`),this.knob.className=`${t}-stick-knob`,this.element.append(this.knob),e.append(this.style,this.element),this.element.addEventListener(`pointerdown`,this.onDown,{passive:!1}),this.element.addEventListener(`pointermove`,this.onMove),this.element.addEventListener(`pointerup`,this.onUp),this.element.addEventListener(`pointercancel`,this.onUp),this.element.addEventListener(`lostpointercapture`,this.onUp)}get vector(){return this.current}get magnitude(){return this.push}get active(){return this.pointer!==null}setVisible(e){this.element.hidden=!e,e||this.release()}destroy(){this.element.removeEventListener(`pointerdown`,this.onDown),this.element.removeEventListener(`pointermove`,this.onMove),this.element.removeEventListener(`pointerup`,this.onUp),this.element.removeEventListener(`pointercancel`,this.onUp),this.element.removeEventListener(`lostpointercapture`,this.onUp),this.element.remove(),this.style.remove()}onDown=e=>{if(this.pointer===null){e.preventDefault(),this.pointer=e.pointerId;try{this.element.setPointerCapture(e.pointerId)}catch{}this.element.classList.add(`${this.prefix}-active`),this.track(e)}};onMove=e=>{e.pointerId===this.pointer&&this.track(e)};onUp=e=>{e.pointerId===this.pointer&&this.release()};track(e){let n=this.element.getBoundingClientRect(),t=n.width/2,i=e.clientX-(n.left+t),o=e.clientY-(n.top+n.height/2);this.current=l(i,o,t,this.deadZone),this.push=p(i,o,t,this.deadZone);let s=c(i,o,t*h);this.knob.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`}release(){this.pointer=null,this.current={x:0,y:0},this.push=0,this.knob.style.transform=``,this.element.classList.remove(`${this.prefix}-active`)}};export{a as t};