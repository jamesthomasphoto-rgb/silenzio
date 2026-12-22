/* v3.87: the film, 20 seconds, loops until closed (Escape, a tap, or the close control) */
(function(){
var VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
var FS='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec2 v;uniform sampler2D uI,uN,uM;uniform vec2 uR,uS;uniform vec3 uC,uL;uniform float uA,uT,uB;'+
'void main(){vec2 p=vec2(v.x*uR.x,(1.-v.y)*uR.y);vec2 ip=(p-uC.xy)/uC.z/uS;'+
'if(ip.x<0.||ip.y<0.||ip.x>1.||ip.y>1.){gl_FragColor=vec4(0.);return;}'+
'float m=texture2D(uM,ip).r;float g=dot(texture2D(uI,ip).rgb,vec3(.299,.587,.114));vec3 n=normalize(mix(vec3(0.,0.,1.),texture2D(uN,ip).rgb*2.-1.,.55));'+
'float d=max(dot(n,uL),0.);vec3 r=reflect(-uL,n);float rv=max(r.z,0.);float sp=pow(rv,40.)*.5+pow(rv,10.)*.09;'+
'float cx=(ip.x+n.x*.006)*92.;float co=floor(cx);float h=fract(co*.61803+.13);float h2=fract(co*.38197+.71);'+
'float ln=1.-smoothstep(.04,.2,abs(fract(cx)-.5));float y=fract(ip.y*1.25-uT*(.05+.05*step(.7,h))+h2);'+
'float riv=ln*smoothstep(0.,.025,y)*(1.-smoothstep(.025,.2,y))*step(.42,h);'+
'vec2 q=v-.5;float vg=1.-dot(q,q)*1.1;float mm=smoothstep(.15,.85,m);'+
'float hl=(sp*(.28+g)+riv*(.08+.22*d)+d*g*.16)*vg*uA;float sh=(1.-d)*.45*uA;'+
'gl_FragColor=vec4(vec3(hl*.96,hl*.99,hl*1.05)*mm*uB,sh*mm*uB);}';
function sm(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function ease(x){x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
var open=false;
function play(o){o=o||{};var alive=true,pre=!!o.pre,fi=pre,held=pre,pass=0,TG=0,glOK=false,lost=false,noG=false;
 if(open||document.getElementById('szfilm'))return null;open=true;
 var src=document.getElementById('szijs'),m=src&&/<svg class="szi-ksvg"[\s\S]*?<\/svg>/.exec(src.textContent);
 var svgHtml=m?m[0].replace(/id="kgm"/g,'id="kgmF"').replace(/url\(#kgm\)/g,'url(#kgmF)').replace('class="szi-ksvg"','class="fsv"').replace(/ style="[^"]*"/g,''):'';
 var f=document.createElement('div');f.id='szfilm';f.setAttribute('role','dialog');f.setAttribute('aria-label','Silenzio film');
 f.innerHTML='<div class="fbig fbg" aria-hidden="true"></div><div class="fst"><img class="fbase" alt="" src="img/laurel-hq.jpg?v=357"><canvas class="fgl"></canvas>'+svgHtml+'</div><canvas class="fjw"></canvas><div class="fbig" aria-hidden="true"></div><canvas class="fdu"></canvas><button type="button" class="fx" aria-label="Close">&times;</button>';
 if(pre){f.style.zIndex='2147482900';f.classList.add('on')}document.body.appendChild(f);document.documentElement.classList.add('szf-lock');var base=f.querySelector('.fbase');
 var phone=innerWidth<=860,dpr=Math.min(devicePixelRatio||1,phone?1.25:1.5);
 var stg=f.querySelector('.fst'),gcv=f.querySelector('.fgl'),dcv=f.querySelector('.fdu'),sv=f.querySelector('.fsv'),dx=dcv.getContext('2d'),jcv=f.querySelector('.fjw'),jx=jcv.getContext('2d');
 var bkc=document.createElement('canvas');bkc.className='fbk';f.insertBefore(bkc,jcv);var bkx=bkc.getContext('2d'),mcv=null;
 var big=f.querySelector('.fbig:not(.fbg)'),bgk=f.querySelector('.fbg'),bch=[],gch=[];'シレンツィオ'.split('').forEach(function(c){var sp=document.createElement('span');sp.textContent=c;if(c==='ィ')sp.className='sm';big.appendChild(sp);bch.push(sp);var g=sp.cloneNode(true);bgk.appendChild(g);gch.push(g)});
 var GP=null,GC=null,gbc=null,gbx=null,FSZ=40,GSZ=80,lastF=-1,lastE=-1,fpos=null,epos=null,mA=null,mW=0,mH=0,RU=0;
 function placeBig(){FSZ=phone?Math.min(H*.3/6.42,W*.1):Math.min(H*.5/6.42,W*.07);GSZ=phone?Math.min(H*.5/6.42,W*.18):Math.min(H*.85/6.42,W*.1);big.style.fontSize=FSZ.toFixed(1)+'px';big.style.right='auto';lastF=lastE=-1}
 function maskData(){if(mA||!mim||!mim.complete||!mim.naturalWidth)return mA;try{var c=document.createElement('canvas');c.width=Math.round(mim.naturalWidth/4);c.height=Math.round(mim.naturalHeight/4);var x=c.getContext('2d');x.drawImage(mim,0,0,c.width,c.height);var dd=x.getImageData(0,0,c.width,c.height).data;mW=c.width;mH=c.height;mA=new Uint8Array(mW*mH);for(var i=0,j=0;j<mA.length;i+=4,j++)mA[j]=dd[i];c.width=c.height=0}catch(e){mA=null}return mA}
 function cov(x,y,w,h){var s0=Math.max(W/IW,H/IH),ox0=(W-IW*s0)*.52,oy0=(H-IH*s0)*.18,cx=W*.5,cy=H*.55,n=0,t=0;for(var i=0;i<=5;i++)for(var j=0;j<=13;j++){var sx=x+w*i/5,sy=y+h*j/13,px=cx+(sx-cx)/1.05,py=cy+(sy-cy)/1.05,u=(px-ox0)/(IW*s0),v=(py-oy0)/(IH*s0);n++;if(u>=0&&u<1&&v>=0&&v<1&&mA[((v*mH)|0)*mW+((u*mW)|0)]>127)t++}return t/n}
 /* each pass of the writing lands in a new spot: the gold one only where the frame is empty, the see-through one at the edge of the head */
 function pick(w,h,mode,k,avoid){var ok=[],all=[],st=Math.max(12,W*.03),ys=h>H*.85?[(H-h)/2]:[H*.06,(H-h)/2,H*.94-h];
  for(var x=W*.03;x<=W*.97-w;x+=st)for(var q=0;q<ys.length;q++){var y=ys[q];if(avoid&&Math.abs(x-avoid.x)<(w+avoid.w)/2+24&&y<avoid.y+avoid.h&&y+h>avoid.y)continue;var c=cov(x-14,y-14,w+28,h+28),o={x:x,y:y,w:w,h:h,c:c};all.push(o);if(mode?c>.12&&c<.55:c<.02)ok.push(o)}
  if(!ok.length){all.sort(function(a,b){return mode?Math.abs(a.c-.35)-Math.abs(b.c-.35):a.c-b.c});ok=all.slice(0,3)}
  if(!ok.length)return{x:W*.8,y:H*.1,w:w,h:h};return ok[Math.floor(ok.length*((k*.618+.13+mode*.37)%1))]}
 var gl=null;try{gl=gcv.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:true})||gcv.getContext('experimental-webgl')}catch(e){}
 gcv.addEventListener('webglcontextlost',function(e){e.preventDefault();lost=true},false);
 var km=sv?[].slice.call(sv.querySelectorAll('.km')):[],kh=sv?[].slice.call(sv.querySelectorAll('.kh')):[],ks=sv?[].slice.call(sv.querySelectorAll('.ks')):[],kj=sv?[].slice.call(sv.querySelectorAll('.kj')):[],kg=sv?sv.querySelector('.kg'):null;
 /* the cracks, in order down the face, each with its own length and path */
 var cr=km.map(function(p,i){var L=1,b={x:0,y:0,height:0};try{L=p.getTotalLength();b=p.getBBox()}catch(e){}return{i:i,L:L,cy:b.y+b.height/2,p:p,h:kh[i],s:ks[i]}});
 cr.sort(function(a,b){return a.cy-b.cy});
 var N=cr.length,T0=2.6,ST=N?Math.min(.95,(12.6-T0-1.7)/Math.max(1,N-1)):1,DUR=1.8;
 cr.forEach(function(c,k){c.t=T0+k*ST});
 try{document.fonts.load('40px "Yuji Syuku"','シレンツィオ')}catch(e){}
 var IW=2208,IH=2943,W,H,raf=0,last=0,T=0,run=false,ready=false;
 var cam={fx:.5,fy:.42,z:1,w:0};
 var P=[];for(var i=0;i<(phone?22:40);i++)P.push({x:Math.random(),y:Math.random(),z:.2+Math.random()*.8,vx:(Math.random()-.5)*.006,vy:-(.002+Math.random()*.006),ph:Math.random()*6.28});
 var R=[],RN=phone?60:140;for(var i=0;i<RN;i++)R.push(nd({}));
 function nd(r){r.x=Math.random()*1.1-.05;r.y=-Math.random()*.4;r.z=.25+Math.random()*.75;r.v=.9+r.z*1.3+Math.random()*.4;r.e=.45+Math.random()*.6;r.sp=0;return r}
 var WORDS=['シレンツィオ','静','金継ぎ','雨','金','使命','道場','旅','仲間'],J=[];
 for(var i=0;i<(phone?11:18);i++)J.push({w:WORDS[i%WORDS.length],x:Math.random(),y:Math.random()*1.4-.4,z:.3+Math.random()*.7,ph:Math.random()*6.28});
 function size(){W=innerWidth;H=innerHeight;phone=W<=860;gcv.width=Math.round(W*dpr);gcv.height=Math.round(H*dpr);dcv.width=gcv.width;dcv.height=gcv.height;jcv.width=gcv.width;jcv.height=gcv.height;if(gl)gl.viewport(0,0,gcv.width,gcv.height);placeBig();placeBase(0)}
 function placeBase(tx){var s=Math.max(W/IW,H/IH);if(base)base.style.transform='translate3d('+((W-IW*s)*.52+(tx||0)).toFixed(2)+'px,'+((H-IH*s)*.18).toFixed(2)+'px,0) scale('+s.toFixed(5)+')'}
 size();addEventListener('resize',size);
 var prog,loc={},tex=[];
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
 if(gl){prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))gl=null;else{gl.useProgram(prog);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var al=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  ['uI','uN','uM','uR','uS','uC','uL','uA','uT','uB'].forEach(function(k){loc[k]=gl.getUniformLocation(prog,k)})}}
 var IC=window.__szImg||(window.__szImg={});function getI(k,u){var i=IC[k];if(!i||(i.complete&&!i.naturalWidth)){i=IC[k]=new Image();try{i.decoding='async'}catch(e){}i.src=u}return i}
 var img=getI('i','img/laurel-hq.jpg?v=357'),nim=getI('n','img/laurel-n.jpg?v=367'),mim=getI('m','img/laurel-m.jpg?v=367'),left=3,texs=[];
 function shrink(im,mh){if(!phone||im.naturalHeight<=mh)return im;try{var c=document.createElement('canvas'),k=mh/im.naturalHeight;c.width=Math.round(im.naturalWidth*k);c.height=mh;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}catch(e){return im}}
 function up(u,im){var sr=shrink(im,u===2?1000:1800),t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,sr);if(sr!==im){sr.width=sr.height=0}texs.push(t);return t}
 /* the film never starts until all three pictures are loaded and decoded; until then the face below is the opening's own */
 function loaded(){if(--left>0||!alive)return;var ok=img.naturalWidth&&nim.naturalWidth&&mim.naturalWidth;if(gl&&ok&&!lost){try{up(0,img);up(1,nim);up(2,mim);gl.uniform1i(loc.uI,0);gl.uniform1i(loc.uN,1);gl.uniform1i(loc.uM,2);glOK=!gl.getError()}catch(e){glOK=false}}ready=true;last=0;T=0;var qt=/[?&]szft=([\d.]+)/.exec(location.search);if(qt){T=parseFloat(qt[1])%20;RU=5;fi=false}f.classList.add('on');start()}
 function whenReady(im){var d0=false,cb=function(){if(d0)return;d0=true;loaded()},fin=function(){if(im.decode){im.decode().then(cb,cb)}else cb()};if(im.complete){if(im.naturalWidth)fin();else cb()}else{im.addEventListener('load',fin);im.addEventListener('error',cb)}setTimeout(cb,15000)}
 whenReady(img);whenReady(nim);whenReady(mim);
 var g2=gl?null:gcv.getContext('2d');
 function frame(now){raf=0;if(!run||!alive)return;var rdt=last?Math.min(.1,(now-last)/1000):0;last=now;TG+=rdt;var dt=held?0:rdt;T+=dt;if(T>=20){T-=20;pass++}try{draw(dt)}catch(e){try{console.warn('szfilm',e)}catch(e2){}}raf=requestAnimationFrame(frame)}
 function start(){if(run||!ready)return;run=true;last=0;raf=requestAnimationFrame(frame)}
 function stop(){run=false;if(raf)cancelAnimationFrame(raf);raf=0}
 function draw(dt){RU+=dt;
  /* the statue fades in over the opening's own face, and when it follows the opening it starts at the opening's darkness and framing, then eases into the film */
  var gIn=glOK&&!lost?sm(0,1.6,TG):0,A=fi?sm(.6,5,RU):1,GA=1-sm(18.2,19.6,T),zin=fi?ease(sm(0,6,RU)):1,ksc=1+.05*zin;
  /* camera fixed: the statue holds its frame and sways left and right, two slow sways per loop */
  var s=Math.max(W/IW,H/IH),ox=(W-IW*s)*.52,oy=(H-IH*s)*.18,rx=ox,ry=oy;
  var sw=Math.sin(T*Math.PI/5)*(fi?sm(0,5,RU):1),deg=(phone?1.6:2.2)*sw;
  stg.style.transform='perspective('+(phone?900:1500)+'px) rotateY('+deg.toFixed(3)+'deg) translate3d('+(-sw*(phone?3:5)).toFixed(2)+'px,0,0) scale('+ksc.toFixed(4)+')';
  
  /* the light drifts around the statue, a little out of step with the sway */
  var lx=.62*Math.sin(T*Math.PI/10+.9),ly=-.42+.16*Math.sin(T*Math.PI/5+1.7),lz=.66,ln=Math.sqrt(lx*lx+ly*ly+lz*lz);lx/=ln;ly/=ln;lz/=ln;
  if(gl&&glOK&&!lost){gl.uniform1f(loc.uB,gIn);gl.uniform2f(loc.uR,gcv.width,gcv.height);gl.uniform2f(loc.uS,IW,IH);gl.uniform3f(loc.uC,ox*dpr,oy*dpr,s*dpr);gl.uniform3f(loc.uL,lx,ly,lz);gl.uniform1f(loc.uA,A);gl.uniform1f(loc.uT,T);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  
  if(sv){sv.style.transform='translate3d('+ox.toFixed(2)+'px,'+oy.toFixed(2)+'px,0) scale('+(IW*s/736).toFixed(5)+')';
   var ga=GA*(.86+.14*Math.max(0,.5+.5*lx));sv.style.opacity=ga.toFixed(3);
   for(var j=0;j<N;j++){var c=cr[j],p=(fi&&pass===0)?1:ease((T-c.t)/DUR),off=(1-p).toFixed(4);c.p.style.strokeDashoffset=off;if(c.h)c.h.style.strokeDashoffset=off;if(c.s){c.s.style.strokeDashoffset=(.035-p*1.035).toFixed(4);c.s.style.opacity=(p>0&&p<1)?'1':'0'}}
   for(var q=0;q<kj.length;q++){var a=sm(13.6+q*.34,14.4+q*.34,T)*(1-sm(17.6,18.6,T));kj[q].style.opacity='0'}}
  /* the big シレンツィオ writes itself out, holds, fades, and writes again: four times per 20s loop, last fade lands on the loop point */
  var bc=T%5,bo=(1-sm(4,4.8,bc))*(fi&&pass===0&&T<5?0:1),kF=Math.floor(T/5);if(kF!==lastF&&maskData()){lastF=kF;fpos=pick(FSZ*1.15,FSZ*6.5,0,kF,null);big.style.left=fpos.x.toFixed(0)+'px';big.style.top=fpos.y.toFixed(0)+'px'}for(var bi=0;bi<bch.length;bi++){var bp=sm(.2+bi*.3,.9+bi*.3,bc);bch[bi].style.clipPath='inset(-15% -40% '+((1-bp)*115-15).toFixed(1)+'% -40%)';bch[bi].style.opacity=((.2+.8*bp)*bo*(bp>0?1:0)).toFixed(3)}
  var gc=(T+2.5)%5,go=(1-sm(4,4.8,gc))*sm(0,3,RU)*(T<2.5&&pass===0?0:1),kE=Math.floor((T+2.5)/5)%4;if(kE!==lastE&&maskData()){lastE=kE;epos=pick(GSZ*1.15,GSZ*6.5,1,kE,fpos)}
  /* the echo: a large see-through シレンツィオ written in the dark behind the head, cut by the statue mask so it never crosses the face */
  if(bkc.width!==dcv.width||bkc.height!==dcv.height){bkc.width=dcv.width;bkc.height=dcv.height}
  if(!mcv&&mim.complete&&mim.naturalWidth){try{mcv=document.createElement('canvas');mcv.width=Math.round(mim.naturalWidth/3);mcv.height=Math.round(mim.naturalHeight/3);var mc=mcv.getContext('2d');mc.drawImage(mim,0,0,mcv.width,mcv.height);var id=mc.getImageData(0,0,mcv.width,mcv.height),pd=id.data;for(var pi=0;pi<pd.length;pi+=4){pd[pi+3]=pd[pi];pd[pi]=pd[pi+1]=pd[pi+2]=0}mc.putImageData(id,0,0)}catch(e){mcv=0}}
  bkx.setTransform(1,0,0,1,0,0);bkx.clearRect(0,0,bkc.width,bkc.height);bkx.globalCompositeOperation='source-over';
  /* the globe, carved in the same dark stone, turning slowly behind the head (a fifth of a turn per loop, faded at the loop point; no flights) */
  if(!GP){GP=[];GC=[];var A2=window.__x14wmApi;if(A2&&A2.land){for(var la=82;la>-58;la-=2.4){var cl=Math.cos(la*Math.PI/180),st2=2.4/Math.max(.25,cl);for(var lo=-180;lo<180;lo+=st2)if(A2.land(lo,la))GP.push([cl*Math.cos(lo*Math.PI/180),Math.sin(la*Math.PI/180),cl*Math.sin(lo*Math.PI/180)])}}
   var sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}for(var ci=0;ci<5;ci++){var a1=rnd()*6.283,b1=(rnd()-.5)*2.2,pts=[];for(var cj=0;cj<14;cj++){a1+=(rnd()-.3)*.09;b1+=(rnd()-.5)*.07;pts.push([Math.cos(b1)*Math.cos(a1),Math.sin(b1),Math.cos(b1)*Math.sin(a1)])}GC.push(pts)}}
  var gA=sm(.4,3,T)*(1-sm(18,19.8,T))*sm(0,3,RU);
  if(gA>.01&&!noG)try{var gR=(phone?Math.min(W*.62,H*.34):H*.56)*dpr,gX=(phone?W*.56:W*.6)*dpr,gY=(phone?H*.33:H*.42)*dpr,th=-1.9+T*1.2566/20,tc=Math.cos(th),ts=Math.sin(th),tl=.38,cc=Math.cos(tl),cs=Math.sin(tl);
   /* drawn solid into its own canvas first, so the land reads as one carved stone surface, then laid in at low opacity */
   var gw=Math.ceil(gR*2)+4;if(!gbc){gbc=document.createElement('canvas');gbx=gbc.getContext('2d')}if(gbc.width!==gw){gbc.width=gbc.height=gw}var o2=gw/2;
   gbx.globalCompositeOperation='source-over';gbx.globalAlpha=1;gbx.clearRect(0,0,gw,gw);
   var gg=gbx.createRadialGradient(o2+gR*lx*.45,o2+gR*ly*.45,gR*.05,o2,o2,gR);gg.addColorStop(0,'rgb(46,46,44)');gg.addColorStop(.75,'rgb(24,24,23)');gg.addColorStop(1,'rgb(10,10,10)');gbx.fillStyle=gg;gbx.beginPath();gbx.arc(o2,o2,gR,0,6.283);gbx.fill();
   function prj(p){var x=p[0]*tc-p[2]*ts,z=p[0]*ts+p[2]*tc,y=p[1]*cc-z*cs,z2=p[1]*cs+z*cc;return[x,y,z2]}
   /* land as overlapping soft round strokes, so it reads as carved relief on every browser */var dr=gR*.036;gbx.globalAlpha=.5;for(var gi2=0;gi2<GP.length;gi2++){var q=prj(GP[gi2]);if(q[2]<=.02)continue;var dif=Math.max(0,q[0]*lx-q[1]*ly+q[2]*lz),nz=((gi2*2654435761)>>>0)%15-7,v=Math.round((58+118*dif+nz)*(.5+.5*q[2]));gbx.fillStyle='rgb('+v+','+(v-1)+','+(v-6)+')';gbx.beginPath();gbx.ellipse(o2+gR*q[0],o2-gR*q[1],dr*(.3+.7*q[2]),dr,0,0,6.283);gbx.fill()}gbx.globalAlpha=1;
   gbx.strokeStyle='rgb(224,192,126)';gbx.lineWidth=1.1*dpr;gbx.lineCap='round';for(var c3=0;c3<GC.length;c3++){var pp=GC[c3];gbx.beginPath();var pen2=0;for(var c4=0;c4<pp.length;c4++){var q3=prj(pp[c4]);if(q3[2]<=.05){pen2=0;continue}if(pen2)gbx.lineTo(o2+gR*q3[0],o2-gR*q3[1]);else{gbx.moveTo(o2+gR*q3[0],o2-gR*q3[1]);pen2=1}}gbx.globalAlpha=.7;gbx.stroke();gbx.globalAlpha=1}
   gbx.globalCompositeOperation='destination-in';gbx.beginPath();gbx.arc(o2,o2,gR,0,6.283);gbx.fill();gbx.globalCompositeOperation='source-over';
   bkx.globalAlpha=gA*.62;bkx.filter='blur('+(.6*dpr).toFixed(2)+'px)';bkx.drawImage(gbc,gX-o2,gY-o2);bkx.filter='none';
   bkx.globalAlpha=1}catch(e){noG=true;bkx.filter='none';bkx.globalAlpha=1}
  var gs=GSZ*dpr,gx=((epos?epos.x:W*.8)+GSZ*.575)*dpr,gy=(epos?epos.y:H*.1)*dpr,bch2='シレンツィオ';
  bkx.font=gs.toFixed(0)+'px "Yuji Syuku",serif';bkx.textAlign='center';bkx.textBaseline='top';bkx.fillStyle='rgb(224,192,126)';bkx.shadowColor='rgba(214,170,80,.5)';bkx.shadowBlur=24*dpr;
  for(var gi=0;gi<6;gi++){var gp=sm(.2+gi*.3,.9+gi*.3,gc);if(gp<=0)continue;var cy=gy+gi*gs*1.07,sc=bch2.charAt(gi)==='ィ'?.72:1;bkx.save();bkx.globalAlpha=(.2+.8*gp)*go*.24;bkx.beginPath();bkx.rect(gx-gs,cy-gs*.15,gs*2,gs*1.3*gp);bkx.clip();bkx.translate(gx,cy+gs*(1-sc)/2);bkx.scale(sc,sc);bkx.fillText(bch2.charAt(gi),0,0);bkx.restore()}
  bkx.shadowBlur=0;
  if(mcv){var sk=ksc,cxp=W*.5,cyp=H*.55,tx=-sw*(phone?3:5);bkx.globalCompositeOperation='destination-out';bkx.globalAlpha=1;bkx.drawImage(mcv,(cxp+sk*(ox-cxp)+tx)*dpr,(cyp+sk*(oy-cyp))*dpr,IW*s*sk*dpr,IH*s*sk*dpr);bkx.globalCompositeOperation='source-over'}for(var gi=0;gi<0;gi++){var gp=0;gch[gi].style.clipPath='inset(-15% -40% '+((1-gp)*115-15).toFixed(1)+'% -40%)';gch[gi].style.opacity=((.05+.19*gp)*go*(gp>0?1:0)).toFixed(3)}
  /* rain, gold motes in the mist, and the words falling behind the statue */
  var cw=dcv.width,ch=dcv.height,lsx=cw*(.5+lx*.48),lsy=ch*(.36+ly*.5);dx.clearRect(0,0,cw,ch);
  var px=(ox-rx)/W,py=(oy-ry)/H,ra=(.45+.55*A)*sm(0,3,RU);
  dx.lineCap='round';
  for(var i=0;i<R.length;i++){var r=R[i];
   if(r.sp>0){r.sp-=dt;var k2=1-r.sp/.35;dx.strokeStyle='rgba(220,230,240,'+(.32*(1-k2)*r.z*ra).toFixed(3)+')';dx.lineWidth=.8*dpr;dx.beginPath();dx.ellipse(r.hx*cw,r.hy*ch,(2+9*k2)*r.z*dpr,(1+3*k2)*r.z*dpr,0,0,6.283);dx.stroke();if(r.sp<=0)nd(r);continue}
   r.y+=r.v*dt;r.x+=.06*dt*r.z;
   if(r.y>r.e){if(r.z>.55&&Math.random()<.55){r.sp=.35;r.hx=r.x;r.hy=r.e}else nd(r);continue}
   var sx=r.x*cw,sy=r.y*ch,L2=(10+26*r.z)*dpr;
   dx.strokeStyle='rgba(210,222,235,'+((.07+.2*r.z)*ra).toFixed(3)+')';dx.lineWidth=(.5+.9*r.z)*dpr;dx.beginPath();dx.moveTo(sx,sy);dx.lineTo(sx-.06*L2,sy-L2);dx.stroke()}
  for(var i=0;i<P.length;i++){var q2=P[i];q2.x+=q2.vx*dt;q2.y+=q2.vy*dt;if(q2.y<-.05){q2.y=1.05;q2.x=Math.random()}if(q2.x<-.05)q2.x=1.05;if(q2.x>1.05)q2.x=-.05;
   var sx=(q2.x+px*q2.z*.35)*cw,sy=(q2.y+py*q2.z*.35)*ch,d2=((sx-lsx)*(sx-lsx)+(sy-lsy)*(sy-lsy))/(cw*cw*.06),lit=Math.exp(-d2);
   var al=(.08+.5*lit)*q2.z*(.6+.4*Math.sin(T*1.1+q2.ph))*ra;
   dx.fillStyle='rgba(236,196,120,'+al.toFixed(3)+')';dx.beginPath();dx.arc(sx,sy,(.5+q2.z*1.4)*dpr,0,6.283);dx.fill()}
  jx.clearRect(0,0,cw,ch);jx.globalAlpha=sm(.5,3.5,RU);jx.textAlign='center';jx.textBaseline='top';
  for(var i=0;i<J.length;i++){var w=J[i];w.y+=dt*(.016+.018*w.z);if(w.y>1.15){w.y=-.5;w.x=Math.random();w.w=WORDS[(Math.random()*WORDS.length)|0]}
   var fs=(11+17*w.z)*dpr,sx=(w.x+px*w.z*.12)*cw,sy=(w.y+py*w.z*.12)*ch;jx.font=fs+'px "Yuji Syuku",serif';
   jx.fillStyle='rgba(214,184,138,'+((.16+.30*w.z)*(.8+.2*Math.sin(T*Math.PI/10+w.ph))).toFixed(3)+')';
   for(var c2=0;c2<w.w.length;c2++)jx.fillText(w.w.charAt(c2),sx,sy+c2*fs*1.08)}
 }
 var it=0;function wake(){f.classList.remove('idle');clearTimeout(it);it=setTimeout(function(){f.classList.add('idle')},2500)}wake();
 function vis(){if(document.hidden)stop();else start()}
 function key(e){if(e.key==='Escape'&&!pre)close()}
 function close(){if(!f.parentNode||!alive)return;alive=false;stop();f.classList.remove('on');document.removeEventListener('visibilitychange',vis);document.removeEventListener('keydown',key);removeEventListener('resize',size);
  setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f);document.documentElement.classList.remove('szf-lock');open=false;try{if(gl){texs.forEach(function(t){gl.deleteTexture(t)});var lx3=gl.getExtension('WEBGL_lose_context');if(lx3)lx3.loseContext()}}catch(e){}[gcv,dcv,jcv,bkc,gbc,mcv].forEach(function(c){if(c){c.width=c.height=0}})},700)}
 document.addEventListener('visibilitychange',vis);document.addEventListener('keydown',key);
 f.addEventListener('mousemove',wake);f.addEventListener('click',function(){if(!pre)close()});
 return{go:function(){if(held){held=false;last=0}},top:function(){held=false;pre=false;f.style.zIndex=''},isReady:function(){return ready}};
}
window.szFilm=play;
/* the play button: the site's own opening first, then the film fades in over it and the rain builds */
function playIntro(){if(open||document.getElementById('szfilm'))return;var js=document.getElementById('szijs'),rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
 if(!js||rm||document.getElementById('szintro')){play();return}
 /* the film is built first, black and hidden under the opening, so the home page never shows; the opening holds on its face until the film's face is ready */
 var api=play({pre:true});if(!api)return;
 try{sessionStorage.removeItem('szIntro')}catch(e){}window.scrollTo(0,0);
 window.__szHold=function(end){var t0=Date.now();(function w(){if(api.isReady()||Date.now()-t0>8000){window.__szHold=null;end()}else setTimeout(w,120)})()};
 var code=js.textContent.replace('setTimeout(end,4700);','setTimeout(function(){var h=window.__szHold;if(h)h(end);else end()},4700);');
 try{(new Function(code))()}catch(e){api.top();return}
 var d=document.getElementById('szintro');if(!d){api.top();return}
 var gone=false,tm,mo=new MutationObserver(function(){var x=document.getElementById('szintro');if(x&&x.classList.contains('szi-out'))api.go();if(!x)fin()});
 function fin(){if(gone)return;gone=true;mo.disconnect();clearTimeout(tm);api.top()}
 mo.observe(document.body,{childList:true});mo.observe(d,{attributes:true,attributeFilter:['class']});tm=setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);fin()},20000)}
function addBtn(){var row=document.querySelector('#nav .row');if(!row||document.getElementById('szfbtn'))return;var b=document.createElement('button');b.id='szfbtn';b.type='button';b.title='Play the film';b.setAttribute('aria-label','Play the film');
 b.innerHTML='<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0L10 6L0 12Z" fill="currentColor"/></svg>';b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();playIntro()});
 var bg=row.querySelector('.burger');if(bg)row.insertBefore(b,bg);else row.appendChild(b)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addBtn);else addBtn();
})();
