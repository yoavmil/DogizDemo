import{I as Ut,O as Pe,W as _r,k as Pn,lt as mt}from"./chunk-Bl7027wR.js";var b=`
attribute float aLife;
attribute vec3 aColor;
uniform float uScale;
varying float vLife;
varying vec3 vColor;
void main() {
  vLife = aLife;
  vColor = aColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uScale * 0.26 * (0.35 + 0.65 * aLife);
}
`;var g=`
varying float vLife;
varying vec3 vColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float glow = max(1.0 - length(p), 0.0);
  float star = max(0.0, 1.0 - abs(p.x) * 5.0) * max(0.0, 1.0 - abs(p.y)) + max(0.0, 1.0 - abs(p.y) * 5.0) * max(0.0, 1.0 - abs(p.x));
  float a = clamp(glow * glow + star, 0.0, 1.0) * vLife;
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(vColor, vec3(1.0), 0.55) * a, a);
}
`;var c=class{constructor(t=320){this.capacity=t;this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t).fill(1),this.colour=new Float32Array(t*3),this.geometry.setAttribute(`position`,new Ut(this.pos,3)),this.geometry.setAttribute(`aLife`,new Ut(new Float32Array(t),1)),this.geometry.setAttribute(`aColor`,new Ut(this.colour,3)),this.material=new Pn({vertexShader:b,fragmentShader:g,uniforms:{uScale:{value:40}},transparent:!0,depthWrite:!1,blending:2}),this.points=new _r(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5}capacity;points;geometry=new mt;material;pos;vel;life;maxLife;colour;next=0;c=new Pe;setScale(t){this.material.uniforms.uScale.value=t}burst(t,o,s,e=1,i=.08){for(let r=0;r+1<t.length;r+=2)for(let l=0;l<e;l++)this.spawn(t[r]+(Math.random()-.5)*.3,t[r+1]+(Math.random()-.5)*.3,i,o,s*(.7+Math.random()*.6),.4,.5+Math.random()*.9)}puff(t,o,s,e,i){for(let r=0;r<e;r++)this.spawn(t,o,.3,s,i*(.6+Math.random()*.6),2.2,.6+Math.random()*1.6)}clear(){this.life.fill(0)}update(t){let o=this.geometry.getAttribute(`aLife`),s=o.array;for(let e=0;e<this.capacity;e++){if(this.life[e]<=0){s[e]=0;continue}this.life[e]=Math.max(0,this.life[e]-t);let i=e*3;this.pos[i]+=this.vel[i]*t,this.pos[i+1]+=this.vel[i+1]*t,this.pos[i+2]+=this.vel[i+2]*t,this.vel[i]*=1-2*t,this.vel[i+2]*=1-2*t,s[e]=this.life[e]/this.maxLife[e]}o.needsUpdate=!0,this.geometry.getAttribute(`position`).needsUpdate=!0,this.geometry.getAttribute(`aColor`).needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}spawn(t,o,s,e,i,r,l){let h=this.next;this.next=(this.next+1)%this.capacity;let a=h*3,m=Math.random()*Math.PI*2,f=r*Math.random();this.pos[a]=t,this.pos[a+1]=s,this.pos[a+2]=o,this.vel[a]=Math.cos(m)*f,this.vel[a+1]=l,this.vel[a+2]=Math.sin(m)*f,this.c.set(e),this.colour[a]=this.c.r,this.colour[a+1]=this.c.g,this.colour[a+2]=this.c.b,this.life[h]=i,this.maxLife[h]=i}};export{c as t};