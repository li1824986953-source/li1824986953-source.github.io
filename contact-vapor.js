// Reconstructed from the local reference recording, with separate entrance and exit flows.
// Preserve the original condensation/release. Each fully released title gives way to the next language.
const settings={enter:1.25,hold:1.85,exit:1.8,gap:.14,density:.9,maxDpr:2};
const greetings=[
  ['zh-Hans','欢迎联系'],['en','Get in touch'],['ja','お気軽にご連絡ください'],['ko','편하게 연락 주세요'],
  ['es','Contáctame'],['fr','Contactez-moi'],['de','Kontakt aufnehmen'],['it','Contattami'],
  ['pt','Entre em contato'],['ru','Свяжитесь со мной'],['ar','تواصل معي'],['hi','मुझसे संपर्क करें'],
  ['bn','আমার সঙ্গে যোগাযোগ করুন'],['id','Hubungi saya'],['tr','Benimle iletişime geçin'],['vi','Liên hệ với tôi'],
  ['th','ติดต่อฉัน'],['fa','با من تماس بگیرید'],['ur','مجھ سے رابطہ کریں'],['ms','Hubungi saya'],
  ['fil','Makipag-ugnayan sa akin'],['nl','Neem contact op'],['pl','Skontaktuj się ze mną'],['uk','Зв’яжіться зі мною'],
  ['el','Επικοινωνήστε μαζί μου'],['he','צרו איתי קשר'],['sv','Kontakta mig'],['no','Ta kontakt'],
  ['da','Kontakt mig'],['fi','Ota yhteyttä'],['is','Hafðu samband'],['cs','Kontaktujte mě'],
  ['sk','Kontaktujte ma'],['hu','Lépj kapcsolatba velem'],['ro','Contactează-mă'],['bg','Свържете се с мен'],
  ['sr','Контактирајте ме'],['hr','Javite mi se'],['sl','Stopite v stik z mano'],['lt','Susisiekite su manimi'],
  ['lv','Sazinieties ar mani'],['et','Võta minuga ühendust'],['ka','დამიკავშირდით'],['hy','Կապվեք ինձ հետ'],
  ['az','Mənimlə əlaqə saxlayın'],['kk','Менімен байланысыңыз'],['uz','Men bilan bog‘laning'],['mn','Надтай холбогдоорой'],
  ['ta','என்னைத் தொடர்பு கொள்ளுங்கள்'],['te','నన్ను సంప్రదించండి'],['mr','माझ्याशी संपर्क साधा'],['gu','મારો સંપર્ક કરો'],
  ['pa','ਮੇਰੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ'],['kn','ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಿ'],['ml','എന്നെ ബന്ധപ്പെടുക'],['ne','मलाई सम्पर्क गर्नुहोस्'],
  ['si','මා අමතන්න'],['my','ကျွန်ုပ်ကို ဆက်သွယ်ပါ'],['km','សូមទាក់ទងមកខ្ញុំ'],['lo','ຕິດຕໍ່ຂ້ອຍ'],
  ['sw','Wasiliana nami'],['am','ያግኙኝ'],['ha','Tuntuɓe ni'],['yo','Kàn sí mi'],
  ['ig','Kpọtụrụ m'],['af','Kontak my'],['zu','Xhumana nami'],['ca','Contacta amb mi'],
  ['eu','Jarri nirekin harremanetan'],['gl','Contacta comigo'],['ga','Déan teagmháil liom'],['cy','Cysylltwch â mi'],
  ['zh-Hant','歡迎聯絡']
];
const rtl=new Set(['ar','fa','ur','he']);
function applyGreeting(host,heading,index){
  const [lang,label]=greetings[index];
  heading.textContent=label;heading.lang=lang;heading.dir=rtl.has(lang)?'rtl':'ltr';
  host.dataset.language=lang;host.dataset.languageIndex=String(index);
}

const vertexText=`
attribute vec2 aPosition;
varying vec2 vUv;
void main(){vUv=(aPosition+1.0)*0.5;gl_Position=vec4(aPosition,0.0,1.0);}`;
const fragmentText=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uMask;
uniform vec2 uSize;
uniform vec4 uBounds;
uniform float uMode;
uniform float uTime;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  float alpha=texture2D(uMask,vUv).a;
  vec2 pixel=vec2(vUv.x,1.0-vUv.y)*uSize;
  float x=clamp((pixel.x-uBounds.x)/max(uBounds.z-uBounds.x,1.0),0.0,1.0);
  float grain=hash(floor(pixel*1.2));
  float reveal=1.0;
  if(uMode<0.5){
    float settle=0.10+x*0.90+grain*0.13;
    reveal=smoothstep(-0.025,0.08,uTime-settle);
  }else if(uMode>1.5){
    float release=x*0.70+grain*0.12;
    reveal=1.0-smoothstep(-0.02,0.14,uTime-release);
  }
  gl_FragColor=vec4(vec3(1.0),alpha*reveal);
}`;
const vertexDust=`
precision highp float;
attribute vec2 aAnchor;
attribute vec3 aSeed;
attribute float aAlpha;
uniform vec2 uSize;
uniform vec4 uBounds;
uniform float uFont;
uniform float uDpr;
uniform float uMode;
uniform float uTime;
varying vec3 vColor;
varying float vAlpha;
void main(){
  float nx=clamp((aAnchor.x-uBounds.x)/max(uBounds.z-uBounds.x,1.0),0.0,1.0);
  float ny=(aAnchor.y-uBounds.y)/max(uBounds.w-uBounds.y,1.0);
  vec2 p=aAnchor;
  float age;
  float opacity;
  float tint;
  if(uMode<0.5){
    // Dust comes from the RIGHT and settles from LEFT to RIGHT.
    float settle=0.10+nx*0.90+aSeed.x*0.13;
    age=settle-uTime;
    float travel=max(age,0.0);
    float curl=sin(nx*10.0+ny*2.5-travel*6.0);
    float detail=sin(nx*27.0+ny*8.0+travel*9.0);
    vec2 jitter=(aSeed.yz-0.5)*pow(travel,1.3)*0.72;
    p+=uFont*(vec2(1.40*travel+curl*travel*0.22,
      -0.48*travel+curl*travel*0.28+detail*travel*0.10)+jitter);
    opacity=(1.0-smoothstep(0.55,0.95,age))*smoothstep(-0.08,0.02,age);
    tint=clamp(age*2.8,0.0,1.0);
  }else{
    // Released dust curls UP and LEFT, rather than reversing the entrance.
    float release=nx*0.70+aSeed.x*0.12;
    age=uTime-release;
    float travel=max(age,0.0);
    float curl=sin(nx*7.0+ny*2.0-travel*5.0);
    float detail=sin(nx*23.0+ny*7.0-travel*9.0);
    vec2 jitter=(aSeed.yz-0.5)*pow(travel,1.2)*0.68;
    p+=uFont*(vec2(-0.90*travel+curl*travel*0.22,
      -1.55*travel+curl*travel*0.36+detail*travel*0.12)+jitter);
    opacity=smoothstep(-0.015,0.035,age)*(1.0-smoothstep(0.32,0.95,age));
    tint=clamp(age*3.2,0.0,1.0);
  }
  vAlpha=opacity*aAlpha*0.92;
  vColor=mix(vec3(1.0),vec3(0.66,0.56,0.94),tint);
  gl_Position=vec4(p.x/uSize.x*2.0-1.0,1.0-p.y/uSize.y*2.0,0.0,1.0);
  gl_PointSize=(0.65+aSeed.y*0.45)*uDpr;
}`;
const fragmentDust=`
precision mediump float;
varying vec3 vColor;
varying float vAlpha;
void main(){
  float soft=1.0-smoothstep(0.28,0.5,length(gl_PointCoord-0.5));
  gl_FragColor=vec4(vColor,vAlpha*soft);
}`;

document.querySelectorAll('[data-contact-vapor]').forEach(host=>{
  const canvas=host.querySelector('canvas'),heading=host.querySelector('h2');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let languageIndex=0;
  applyGreeting(host,heading,languageIndex);
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,premultipliedAlpha:false});
  if(!gl){
    // A simple opacity transition remains available if WebGL is unsupported.
    let timer=0,animation=null,visible=false;
    const stop=()=>{clearTimeout(timer);timer=0;animation?.cancel();animation=null;heading.style.opacity='';};
    const active=()=>visible&&!document.hidden&&!reduced.matches;
    const start=()=>{
      stop();if(!active())return;
      heading.style.fontSize='';let size=parseFloat(getComputedStyle(heading).fontSize);
      const range=document.createRange();range.selectNodeContents(heading);
      const available=host.clientWidth*.90,actual=range.getBoundingClientRect().width;
      if(actual>available)heading.style.fontSize=(size*available/actual)+'px';
      animation=heading.animate([{opacity:0},{opacity:1}],{duration:settings.enter*1000,fill:'both',easing:'ease-out'});
      timer=setTimeout(()=>{
        if(!active())return;animation.cancel();
        animation=heading.animate([{opacity:1},{opacity:0}],{duration:settings.exit*1000,fill:'both',easing:'ease-in'});
        timer=setTimeout(()=>{
          if(!active())return;languageIndex=(languageIndex+1)%greetings.length;applyGreeting(host,heading,languageIndex);start();
        },(settings.exit+settings.gap)*1000);
      },(settings.enter+settings.hold)*1000);
    };
    const reset=()=>{stop();languageIndex=0;applyGreeting(host,heading,0);heading.style.fontSize='';if(active())start();};
    new IntersectionObserver(([entry])=>{const next=entry.isIntersecting&&entry.intersectionRatio>=.4;if(next!==visible){visible=next;reset();}},{threshold:[0,.4]}).observe(host);
    reduced.addEventListener('change',reset);document.addEventListener('visibilitychange',reset);
    return;
  }
  const mask=document.createElement('canvas'),ink=mask.getContext('2d',{willReadFrequently:true});
  if(!ink)return;
  function program(vertex,fragment){
    const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));return shader;};
    const result=gl.createProgram(),vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
    gl.attachShader(result,vs);gl.attachShader(result,fs);gl.linkProgram(result);
    gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(result,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(result));
    return {value:result,uniforms:Object.fromEntries(['uMask','uSize','uBounds','uMode','uTime','uFont','uDpr'].map(name=>[name,gl.getUniformLocation(result,name)]))};
  }
  let text,dust;
  try{text=program(vertexText,fragmentText);dust=program(vertexDust,fragmentDust);}catch(error){console.error(error);return;}
  const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const particles=gl.createBuffer(),texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  let width=0,height=0,font=0,dpr=1,count=0,bounds=[0,0,1,1];
  let frame=0,timer=0,last=0,elapsed=0,visible=false,entered=false,ready=false,lost=false,lastPhase='',state='waiting';
  const random=n=>{const t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t);};
  const clear=()=>gl.clear(gl.COLOR_BUFFER_BIT);
  function common(p,mode,time){
    gl.useProgram(p.value);gl.uniform2f(p.uniforms.uSize,width,height);gl.uniform4fv(p.uniforms.uBounds,bounds);
    gl.uniform1f(p.uniforms.uMode,mode);gl.uniform1f(p.uniforms.uTime,time);
    gl.uniform1f(p.uniforms.uFont,font);gl.uniform1f(p.uniforms.uDpr,dpr);
  }
  function drawDust(mode,time){
    common(dust,mode,time);gl.bindBuffer(gl.ARRAY_BUFFER,particles);
    for(const [name,size,offset]of [['aAnchor',2,0],['aSeed',3,8],['aAlpha',1,20]]){
      const loc=gl.getAttribLocation(dust.value,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,24,offset);
    }
    gl.drawArrays(gl.POINTS,0,count);
  }
  function draw(phase=state,time=elapsed){
    if(!ready||lost)return;
    host.dataset.phase=phase;host.dataset.animationTime=time.toFixed(3);
    if(phase==='waiting'||phase==='hidden'){clear();lastPhase='';return;}
    const mode=phase==='enter'?0:phase==='exit'?2:1,local=mode===1?0:time;
    // During the still hold, reuse the existing frame instead of redrawing it.
    if(phase==='hold'&&lastPhase==='hold')return;
    lastPhase=phase;clear();
    common(text,mode,local);gl.bindBuffer(gl.ARRAY_BUFFER,quad);
    const attr=gl.getAttribLocation(text.value,'aPosition');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(text.uniforms.uMask,0);gl.drawArrays(gl.TRIANGLES,0,3);
    if(mode!==1)drawDust(mode,local);
  }
  function resize(){
    if(lost)return;
    const rect=host.getBoundingClientRect();width=Math.round(rect.width);height=Math.round(rect.height);
    if(!width||!height)return;
    dpr=Math.min(Math.max(devicePixelRatio||1,1.5),settings.maxDpr);font=Math.min(112,width*.205);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);gl.viewport(0,0,canvas.width,canvas.height);
    // Rasterize at device resolution for clean letter edges, sample at CSS resolution for dust.
    mask.width=canvas.width;mask.height=canvas.height;
    ink.setTransform(dpr,0,0,dpr,0,0);
    const family=getComputedStyle(heading).fontFamily;
    ink.font=`600 ${font}px ${family}`;ink.direction=heading.dir;
    const metrics=ink.measureText(heading.textContent);
    const measured=Math.max(metrics.width,Math.abs(metrics.actualBoundingBoxLeft)+Math.abs(metrics.actualBoundingBoxRight));
    if(measured>width*.88){font*=width*.88/measured;ink.font=`600 ${font}px ${family}`;}
    ink.textAlign='center';ink.textBaseline='middle';ink.fillStyle='#fff';ink.fillText(heading.textContent,width/2,height*.57);
    host.dataset.fontSize=font.toFixed(2);
    gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);
    const pixels=ink.getImageData(0,0,mask.width,mask.height).data,data=[];
    bounds=[width,height,0,0];
    for(let y=0;y<height;y+=settings.density)for(let x=0;x<width;x+=settings.density){
      const ix=Math.min(mask.width-1,Math.floor(x*dpr)),iy=Math.min(mask.height-1,Math.floor(y*dpr));
      const alpha=pixels[(iy*mask.width+ix)*4+3]/255;if(alpha<.15)continue;
      const seed=Math.floor(x*31+y*width);
      data.push(x+.25,y+.25,random(seed),random(seed+53),random(seed+707),alpha);
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    }
    count=data.length/6;gl.bindBuffer(gl.ARRAY_BUFFER,particles);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
    ready=true;host.classList.add('is-vapor-ready');host.dataset.particleCount=String(count);lastPhase='';
    draw(reduced.matches?'hold':state);
    wake();
  }
  const active=()=>visible&&!document.hidden&&!reduced.matches&&ready&&!lost;
  function tick(now){
    frame=0;if(!active()){last=0;return;}
    if(last)elapsed+=Math.min(.1,(now-last)/1000);last=now;
    if(state==='enter'&&elapsed>=settings.enter){state='hold';elapsed=0;}
    else if(state==='exit'&&elapsed>=settings.exit){state='hidden';elapsed=0;}
    draw();wake();
  }
  function wake(){
    if(frame||timer||!active())return;
    if(state==='enter'||state==='exit'){frame=requestAnimationFrame(tick);return;}
    last=0;
    if(state==='hold'){
      timer=setTimeout(()=>{timer=0;if(!active())return;state='exit';elapsed=0;lastPhase='';draw();wake();},settings.hold*1000);
    }else if(state==='hidden'){
      timer=setTimeout(()=>{timer=0;if(active())enter((languageIndex+1)%greetings.length);},settings.gap*1000);
    }
  }
  function stop(){cancelAnimationFrame(frame);clearTimeout(timer);frame=0;timer=0;last=0;}
  function enter(index=languageIndex){
    stop();entered=true;visible=true;state='enter';elapsed=0;lastPhase='';
    languageIndex=index;applyGreeting(host,heading,index);
    host.dataset.entryCount=String(Number(host.dataset.entryCount||0)+1);
    resize();wake();
  }
  // Do not animate or regenerate particle buffers while the title is off-screen.
  let observer=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting){
      visible=false;entered=false;state='waiting';stop();languageIndex=0;applyGreeting(host,heading,0);
      if(!reduced.matches&&!lost){clear();lastPhase='';host.dataset.phase='waiting';}
      return;
    }
    if(!entered&&entry.intersectionRatio>=.4){enter(0);}
    else if(entered){visible=entry.intersectionRatio>=.1;if(visible)wake();else stop();}
  },{threshold:[0,.1,.4],rootMargin:'0px 0px -4% 0px'});observer.observe(host);
  new ResizeObserver(resize).observe(host);
  const sync=()=>{
    host.classList.toggle('is-vapor-reduced',reduced.matches);
    if(reduced.matches){stop();languageIndex=0;applyGreeting(host,heading,0);state='hold';elapsed=0;resize();}else if(visible){enter(0);}else{state='waiting';lastPhase='';draw();}
  };
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',()=>document.hidden?stop():wake());
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;stop();host.classList.remove('is-vapor-ready');applyGreeting(host,heading,0);});
  window.addEventListener('pagehide',stop);window.addEventListener('pageshow',wake);
  document.fonts.ready.then(()=>{resize();sync();});
});
