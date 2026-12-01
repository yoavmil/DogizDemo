function l(i,e,t,n){let r=Math.hypot(i,e);return t<=0||r<=t*n?{x:0,y:0}:{x:i/r,y:-e/r}}function h(i,e,t){let n=Math.hypot(i,e);return n<=t||n===0?{x:i,y:e}:{x:i/n*t,y:e/n*t}}var p=(i,e,t)=>`
.${i}-stick {
  position: absolute; bottom: calc(max(14px, env(safe-area-inset-bottom)) + 10px);
  ${t}: calc(max(14px, env(safe-area-inset-${t})) + 10px);
  width: ${e}px; height: ${e}px; border-radius: 50%; box-sizing: border-box;
  background: rgba(248, 251, 247, .22); border: 3px solid rgba(248, 251, 247, .7);
  box-shadow: 0 0 0 2px rgba(35, 50, 59, .35), inset 0 0 18px rgba(35, 50, 59, .25);
  pointer-events: auto; touch-action: none; z-index: 5;
}
.${i}-stick[hidden] { display: none; }
.${i}-stick-knob {
  position: absolute; left: 50%; top: 50%; width: ${Math.round(e*.44)}px; height: ${Math.round(e*.44)}px;
  margin: -${Math.round(e*.22)}px 0 0 -${Math.round(e*.22)}px; border-radius: 50%;
  background: rgba(248, 251, 247, .92); border: 3px solid #23323b; box-shadow: 0 3px 0 #23323b;
  pointer-events: none; transition: transform .08s;
}
.${i}-stick.${i}-active .${i}-stick-knob { transition: none; }
`;var a=class{element=document.createElement(`div`);knob=document.createElement(`div`);style=document.createElement(`style`);prefix;deadZone;pointer=null;current={x:0,y:0};constructor(e,{side:t=`right`,prefix:n=`js`,size:r=132,deadZone:o=.25}={}){this.prefix=n,this.deadZone=o,this.style.textContent=p(n,r,t),this.element.className=`${n}-stick`,this.element.setAttribute(`aria-hidden`,`true`),this.knob.className=`${n}-stick-knob`,this.element.append(this.knob),e.append(this.style,this.element),this.element.addEventListener(`pointerdown`,this.onDown,{passive:!1}),this.element.addEventListener(`pointermove`,this.onMove),this.element.addEventListener(`pointerup`,this.onUp),this.element.addEventListener(`pointercancel`,this.onUp),this.element.addEventListener(`lostpointercapture`,this.onUp)}get vector(){return this.current}get active(){return this.pointer!==null}setVisible(e){this.element.hidden=!e,e||this.release()}destroy(){this.element.removeEventListener(`pointerdown`,this.onDown),this.element.removeEventListener(`pointermove`,this.onMove),this.element.removeEventListener(`pointerup`,this.onUp),this.element.removeEventListener(`pointercancel`,this.onUp),this.element.removeEventListener(`lostpointercapture`,this.onUp),this.element.remove(),this.style.remove()}onDown=e=>{if(this.pointer===null){e.preventDefault(),this.pointer=e.pointerId;try{this.element.setPointerCapture(e.pointerId)}catch{}this.element.classList.add(`${this.prefix}-active`),this.track(e)}};onMove=e=>{e.pointerId===this.pointer&&this.track(e)};onUp=e=>{e.pointerId===this.pointer&&this.release()};track(e){let t=this.element.getBoundingClientRect(),n=t.width/2,r=e.clientX-(t.left+n),o=e.clientY-(t.top+t.height/2);this.current=l(r,o,n,this.deadZone);let s=h(r,o,n*.6);this.knob.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`}release(){this.pointer=null,this.current={x:0,y:0},this.knob.style.transform=``,this.element.classList.remove(`${this.prefix}-active`)}};export{a as t};