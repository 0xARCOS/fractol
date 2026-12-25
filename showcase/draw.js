/* Dibujos compartidos por la página y el vídeo. */
const C={paper:"#dbe5e4",line:"#a9bfc0",ink:"#12211f",blue:"#1b4fd8",red:"#dd2f1f",soft:"#445a58"};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)};
/* El programa en C, compilado para el navegador. */
function core(e){
  const colors=new Map();
  return {
    orbit(n,x,s=10,r=28,b=8/3){e.orbit(n,x,s,r,b);return Float64Array.from(new Float64Array(e.memory.buffer,e.orbit_ptr(),n*3))},
    tint(o){const c=new Uint32Array(o.length/3);for(let i=0;i<c.length;i++){const z=o[i*3+2];let k=colors.get(z);if(k===undefined){k=e.get_lorenz_color(z);if(colors.size<2e5)colors.set(z,k)}c[i]=k}return c},
    picture(type,w,h,scale,cx,cy,it,shift,a,b){e.picture(type,w,h,scale,cx,cy,it,shift,a,b);const s=new Uint8Array(e.memory.buffer,e.image_ptr(),w*h*4),im=new ImageData(w,h),d=im.data;for(let i=0;i<d.length;i+=4){d[i]=s[i+2];d[i+1]=s[i+1];d[i+2]=s[i];d[i+3]=255}return im}
  };
}
/* Símbolo de frente del mapa del tiempo: triángulos fríos y semicírculos cálidos. */
function front(g,x0,x1,y,s){
  g.fillStyle=C.ink;g.fillRect(x0,y-s*.07,x1-x0,s*.14);
  for(let x=x0+s*.4,i=0;x+s<x1;x+=s*1.5,i++){g.beginPath();if(i%2){g.arc(x+s/2,y,s/2,Math.PI,0);g.fillStyle=C.red}else{g.moveTo(x,y);g.lineTo(x+s,y);g.lineTo(x+s/2,y+s*.62);g.fillStyle=C.blue}g.fill()}
}
/* Isobaras alrededor de un centro. */
function isobars(g,cx,cy,r,n,ph,label,col){
  g.lineWidth=2;g.strokeStyle=C.line;for(let k=1;k<=n;k++){g.beginPath();const R=r*k/n;for(let i=0;i<=72;i++){const a=i/72*6.28319,q=R*(1+.13*Math.sin(a*2+ph+k*.22)+.07*Math.sin(a*3-ph*1.4+k*.4));g.lineTo(cx+Math.cos(a)*q*1.15,cy+Math.sin(a)*q)}g.stroke()}
  if(label){g.font=`${Math.max(26,r*.22)}px Shoulders`;g.textAlign="center";g.textBaseline="middle";g.fillStyle=col;g.fillText(label,cx,cy);g.textBaseline="alphabetic"}
}
/* Registro en papel: el valor x de dos trayectorias. */
function strip(g,x,y,w,h,A,B,n,span,k=1){
  g.save();g.beginPath();g.rect(x,y,w,h);g.fillStyle="#f3f7f5";g.fill();g.clip();const i0=Math.max(0,n-span*.86),X=i=>x+(i-i0)/span*w,Y=v=>y+h/2-v*h/46;
  g.lineWidth=1.5*k;g.strokeStyle="#c9d8d6";for(let q=Math.ceil(i0/100)*100;X(q)<x+w;q+=100){g.beginPath();g.moveTo(X(q),y);g.lineTo(X(q),y+h);g.stroke()}for(let v=-20;v<=20;v+=10){g.beginPath();g.moveTo(x,Y(v));g.lineTo(x+w,Y(v));g.stroke()}
  g.lineJoin="round";for(const [o,c,t] of [[B,C.red,9*k],[A,C.blue,4*k]]){g.beginPath();for(let i=Math.floor(i0);i<n;i+=2)g.lineTo(X(i),Y(o[i*3]));g.lineWidth=t;g.strokeStyle=c;g.stroke()}
  if(n>1){const i=Math.floor(n)-1;let yb=Y(B[i*3]),ya=Y(A[i*3]);g.fillStyle=C.red;g.beginPath();g.arc(X(i),yb,13*k,0,7);g.fill();g.fillStyle=C.blue;g.beginPath();g.moveTo(X(i)-10*k,ya-9*k);g.lineTo(X(i)+10*k,ya-9*k);g.lineTo(X(i),ya+10*k);g.fill()}
  g.restore();g.lineWidth=3*k;g.strokeStyle=C.ink;g.strokeRect(x,y,w,h);
}
/* Nube de puntos de Lorenz. pitch 0 y yaw 0 es la vista del programa. */
function cloud(img,o,col,from,to,cam,size=1){
  const {width:W,height:H,data:d}=img,cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),k=cam.k,ox=cam.x,oy=cam.y,gain=cam.gain||1;
  for(let i=Math.floor(from);i<to;i++){const x=o[i*3],y=o[i*3+1],px=(ox+(x*cy-y*sy)*k)|0,py=(oy+((x*sy+y*cy)*cp-(o[i*3+2]-25)*sp)*k)|0,c=col[i];
    for(let b=0;b<size;b++)for(let a=0;a<size;a++){const X=px+a,Y=py+b;if(X<0||X>=W||Y<0||Y>=H)continue;const j=(Y*W+X)*4;d[j]+=(c>>16)*gain;d[j+1]+=(c>>8&255)*gain;d[j+2]+=(c&255)*gain}}
}
const place=(o,i,cam)=>{const x=o[i*3],y=o[i*3+1],c=Math.cos(cam.yaw),s=Math.sin(cam.yaw);return [cam.x+(x*c-y*s)*cam.k,cam.y+((x*s+y*c)*Math.cos(cam.pitch)-(o[i*3+2]-25)*Math.sin(cam.pitch))*cam.k]};
const black=(w,h)=>{const m=new ImageData(w,h),d=m.data;for(let i=0;i<d.length;i+=4){d[i]=6;d[i+1]=9;d[i+2]=12;d[i+3]=255}return m};
