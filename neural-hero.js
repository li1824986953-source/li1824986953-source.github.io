// A rooted network: every branch knows its parent, so signals always follow a wire.
const intro = document.querySelector('.neural-intro');
if (intro) {
  const canvas = intro.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const veil = intro.querySelector('.neural-veil');
  const orb = intro.querySelector('.neural-orb');
  const stage = intro.querySelector('.neural-stage');
  const profile = document.querySelector('.info_wrap');
  // iPads can be wider than a desktop breakpoint in either orientation.
  const mobile = matchMedia('(max-width: 767px), (pointer: coarse)');
  // Let native sticky positioning follow iOS compositor scrolling, rather than
  // cancelling each scroll with a JS translation that can arrive a frame late.
  const profileTrack = document.createElement('div');
  profileTrack.className='neural-profile-track';
  profile.before(profileTrack);profileTrack.append(profile);
  const aperture = document.createElement('div');
  aperture.className='neural-aperture';aperture.setAttribute('aria-hidden','true');
  intro.querySelector('.neural-stage').append(aperture);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const settings = { incomingSpeed:1500, outgoingSpeed:2100, hitRadius:7, maxPackets:500, samples:36, dragSensitivity:.005, driftAmplitude:.11, driftSpeed:.42 };
  let motionTime=0;
  let yaw=0,pitch=0,targetYaw=0,targetPitch=0,drag=null,suppressClick=false,rotations=0;
  let touchGesture=null,touchSequence=false,touchZoom=1,targetTouchZoom=1,touchRoll=0,targetTouchRoll=0,ignoreTouchClickUntil=0;
  let width=0,height=0,radius=82,edges=[],packets=[],lastPointer=null,lastHit=0;
  let lastTime=performance.now(),light=0,scale=1,scaleVelocity=0,progress=0,hole=0,start=0,travel=1;
  let incomingCreated=0,absorbed=0,broadcasts=0,resizeFrame=0;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const ease=t=>t*t*(3-2*t);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,(a.z||0)-(b.z||0));
  function project(point, output={}) {
    let x=point.x-width/2,y=point.y-height/2,z=point.z||0;
    if(!reduced.matches) {
      // A continuous spatial field bends every wire differently. Shared junctions and
      // travelling light use this same field, so neither can detach from the network.
      const span=Math.min(width,height),reach=Math.hypot(x,y,z);
      const envelope=ease(clamp((reach-radius)/(span*.55)));
      const amplitude=Math.min(100,span*settings.driftAmplitude)*envelope,t=motionTime*settings.driftSpeed;
      const nx=x/(span*.52),ny=y/(span*.52),nz=z/(span*.52);
      x+=amplitude*(Math.sin(t+ny*.85+nz*.55)+.3*Math.sin(t*.67-nz*1.3+nx*.4));
      y+=amplitude*(Math.sin(t*.81+nz*.9-nx*.65+2)+.28*Math.sin(t*1.13+nx*1.2));
      z+=amplitude*.8*(Math.sin(t*.73+nx*.8+ny*.6+4)+.25*Math.sin(t*.91-ny*1.1));
    }
    const xx=x*Math.cos(yaw)+z*Math.sin(yaw),zz=-x*Math.sin(yaw)+z*Math.cos(yaw);
    const yy=y*Math.cos(pitch)-zz*Math.sin(pitch),depth=y*Math.sin(pitch)+zz*Math.cos(pitch);
    const focal=Math.hypot(width,height)*2.9,zoom=clamp(focal/(focal-depth),.45,2.5);
    const roll=mobile.matches?touchRoll:0,sceneZoom=mobile.matches?touchZoom:1;
    output.x=width/2+(xx*Math.cos(roll)-yy*Math.sin(roll))*zoom*sceneZoom;
    output.y=height/2+(xx*Math.sin(roll)+yy*Math.cos(roll))*zoom*sceneZoom;
    output.z=depth;
    output.zoom=zoom*sceneZoom;
    return output;
  }
  function seeded(seed) { return ()=> { seed|=0;seed=seed+0x6D2B79F5|0;let n=Math.imul(seed^seed>>>15,1|seed);n=n+Math.imul(n^n>>>7,61|n)^n;return ((n^n>>>14)>>>0)/4294967296; }; }
  function measure(points) {
    const lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+distance(points[i-1],points[i]));
    return {points,lengths,total:lengths.at(-1)};
  }
  function at(path,d) {
    d=clamp(d,0,path.total);let low=1,high=path.points.length-1;
    while(low<high){const mid=(low+high)>>1;if(path.lengths[mid]<d)low=mid+1;else high=mid;}
    const i=low,t=(d-path.lengths[i-1])/(path.lengths[i]-path.lengths[i-1]||1);
    return {x:lerp(path.points[i-1].x,path.points[i].x,t),y:lerp(path.points[i-1].y,path.points[i].y,t),z:lerp(path.points[i-1].z||0,path.points[i].z||0,t)};
  }
  function makeEdge(points,parent=null,join=0,alpha=.3) {
    const edge={...measure(points),screen:points.map(()=>({})),parent,join,alpha,lastTouch:-10,offset:parent?parent.offset+join:0,weight:parent?(parent.parent ? .48 : .85):1.75};edges.push(edge);return edge;
  }
  function curve(a,b,bend,phase) {
    const dx=b.x-a.x,dy=b.y-a.y,dz=(b.z||0)-(a.z||0),len=Math.hypot(dx,dy,dz)||1;
    const dir={x:dx/len,y:dy/len,z:dz/len};
    const normal=normalize(Math.abs(dir.y)<.9?{x:-dir.z,y:0,z:dir.x}:{x:0,y:dir.z,z:-dir.y});
    const binormal={x:dir.y*normal.z-dir.z*normal.y,y:dir.z*normal.x-dir.x*normal.z,z:dir.x*normal.y-dir.y*normal.x};
    // The narrow screen needs fewer samples to describe the same curved wire;
    // keep every branch while halving the mobile projection work.
    const samples=mobile.matches?26:settings.samples;
    return Array.from({length:samples+1},(_,i)=>{
      const t=i/samples;
      const offset=Math.sin(Math.PI*t)*bend+Math.sin(t*Math.PI*3+phase)*Math.sin(Math.PI*t)*bend*.28;
      const twist=Math.sin(Math.PI*t)*Math.sin(phase+t*4)*bend*.65;
      return {x:a.x+dx*t+normal.x*offset+binormal.x*twist,y:a.y+dy*t+normal.y*offset+binormal.y*twist,z:(a.z||0)+dz*t+normal.z*offset+binormal.z*twist};
    });
  }
  function normalize(v){const length=Math.hypot(v.x,v.y,v.z)||1;return {x:v.x/length,y:v.y/length,z:v.z/length};}
  function resize() {
    const nextWidth=stage.clientWidth,nextHeight=stage.clientHeight,nextRadius=orb.offsetWidth/2;
    start=intro.getBoundingClientRect().top+scrollY;travel=Math.max(1,intro.offsetHeight-nextHeight);updateScroll();
    if(mobile.matches)profile.style.removeProperty('translate');
    // Address-bar resize events must not rebuild an unchanged svh canvas.
    if(width===nextWidth&&height===nextHeight&&radius===nextRadius)return;
    touchGesture=null;touchSequence=false;
    width=nextWidth;height=nextHeight;
    const dpr=Math.min(devicePixelRatio||1,mobile.matches?1.5:1.75);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    radius=nextRadius;edges=[];packets=[];lastPointer=null;
    const random=seeded(71931),roots=mobile.matches?44:72,cx=width/2,cy=height/2;
    // A spherical distribution, rather than a shallow sheet, keeps every view populated.
    const outer=Math.hypot(width,height)*.98;
    const endpoint=(direction,r)=>({x:cx+direction.x*r,y:cy+direction.y*r,z:direction.z*r});
    const nearby=direction=>normalize({x:direction.x+(random()-.5)*1.35,y:direction.y+(random()-.5)*1.35,z:direction.z+(random()-.5)*1.35});
    for(let i=0;i<roots;i++) {
      const z=1-2*(i+.5)/roots,angle=i*Math.PI*(3-Math.sqrt(5)),ring=Math.sqrt(1-z*z);
      const direction={x:Math.cos(angle)*ring,y:Math.sin(angle)*ring,z};
      const a=endpoint(direction,radius),b=endpoint(direction,outer*(.95+random()*.15));
      const root=makeEdge(curve(a,b,(random()-.5)*Math.min(width,height)*.65,random()*6),null,0,.3+random()*.25);
      root.weight*=.6+random()*1.1;
      for(let j=0;j<3;j++) {
        const join=root.total*(.18+random()*.55),from=at(root,join),branchDirection=nearby(direction);
        const to=endpoint(branchDirection,outer*(.95+random()*.2));
        const branch=makeEdge(curve(from,to,(random()-.5)*outer*.32,random()*6),root,join,.22+random()*.2);
        branch.weight*=.65+random()*1.1;
        if(j!==1) {
          const twigJoin=branch.total*(.3+random()*.4),point=at(branch,twigJoin);
          const twig=makeEdge(curve(point,endpoint(nearby(branchDirection),outer*(.95+random()*.2)),outer*.12,random()*6),branch,twigJoin,.16+random()*.17);
          twig.weight*=.8+random();
        }
      }
    }
    start=intro.getBoundingClientRect().top+scrollY;travel=Math.max(1,intro.offsetHeight-height);updateScroll();
  }
  function updateScroll() { progress=clamp((scrollY-start)/travel); }
  // Only claim two-finger gestures on the opening scene. One finger keeps the
  // browser's native vertical scrolling; all other pages retain browser zoom.
  function touchPair(touches) {
    const a=[...touches].find(t=>t.identifier===touchGesture?.ids[0])||touches[0];
    const b=[...touches].find(t=>t.identifier===touchGesture?.ids[1])||touches[1];
    return {ids:[a.identifier,b.identifier],distance:Math.max(1,Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)),angle:Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX),x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2};
  }
  function startTouchGesture(event) {
    if(!mobile.matches||progress>.01||event.touches.length!==2||event.target.closest('a'))return;
    if(event.cancelable)event.preventDefault();
    touchGesture=null;
    const pair=touchPair(event.touches);
    touchGesture={...pair,zoom:targetTouchZoom};touchSequence=true;lastPointer=null;
    ignoreTouchClickUntil=performance.now()+700;
  }
  function moveTouchGesture(event) {
    if(!touchSequence)return;
    if(event.cancelable)event.preventDefault();
    if(!touchGesture||event.touches.length!==2||progress>.01)return;
    const pair=touchPair(event.touches);
    targetTouchZoom=clamp(touchGesture.zoom*pair.distance/touchGesture.distance,.55,2);
    // Unwrap across +/- PI so a finger crossing the axis never flips the scene.
    const delta=pair.angle-touchGesture.angle;
    targetTouchRoll+=Math.atan2(Math.sin(delta),Math.cos(delta));
    targetYaw+=(pair.x-touchGesture.x)*settings.dragSensitivity;
    targetPitch=clamp(targetPitch+(pair.y-touchGesture.y)*settings.dragSensitivity,-1.15,1.15);
    touchGesture.angle=pair.angle;touchGesture.x=pair.x;touchGesture.y=pair.y;
  }
  function endTouchGesture(event) {
    if(!touchSequence)return;
    if(event.cancelable)event.preventDefault();
    ignoreTouchClickUntil=performance.now()+700;
    if(event.touches.length<2)touchGesture=null;
    if(event.touches.length===0){touchSequence=false;lastPointer=null;}
  }
  veil.addEventListener('touchstart',startTouchGesture,{passive:false});
  veil.addEventListener('touchmove',moveTouchGesture,{passive:false});
  veil.addEventListener('touchend',endTouchGesture,{passive:false});
  veil.addEventListener('touchcancel',endTouchGesture,{passive:false});
  // Flatten an inward itinerary, preserving branch joins and the exact sampled geometry.
  function routeIn(edge,d) {
    let points=[at(edge,d)];
    while(edge) {
      for(let i=edge.points.length-1;i>=0;i--)if(edge.lengths[i]<d)points.push(edge.points[i]);
      d=edge.join;edge=edge.parent;
      if(edge)points.push(at(edge,d));
    }
    return measure(points);
  }
  function collect(edge,d,time) {
    if(time-edge.lastTouch<220)return;
    if(packets.length>=settings.maxPackets){
      const outward=packets.findIndex(packet=>!packet.inward);
      if(outward<0)return;
      packets.splice(outward,1);
    }
    edge.lastTouch=time;incomingCreated++;
    packets.push({path:routeIn(edge,d),d:0,speed:settings.incomingSpeed,inward:true,delay:0});
  }
  function broadcast() {
    if(progress>.12)return;
    broadcasts++;light=1;scaleVelocity+=.8;
    packets=packets.filter(packet=>packet.inward).slice(-50);
    // Timing at junctions is inherited from the distance back to the central orb.
    for(const edge of edges)if(packets.length<settings.maxPackets)packets.push({path:edge,d:0,speed:settings.outgoingSpeed,inward:false,delay:edge.offset/settings.outgoingSpeed});
  }
  function segmentNear(a,b,p,q) {
    const rx=b.x-a.x,ry=b.y-a.y,sx=q.x-p.x,sy=q.y-p.y,den=rx*sy-ry*sx;
    if(Math.abs(den)>.001) {
      const u=((p.x-a.x)*ry-(p.y-a.y)*rx)/den,t=((p.x-a.x)*sy-(p.y-a.y)*sx)/den;
      if(t>=0&&t<=1&&u>=0&&u<=1)return u;
    }
    const length=sx*sx+sy*sy,u=clamp(((b.x-p.x)*sx+(b.y-p.y)*sy)/(length||1));
    return Math.hypot(b.x-p.x-sx*u,b.y-p.y-sy*u)<settings.hitRadius?u:null;
  }
  function pointerMove(event) {
    if(event.pointerType==='touch')return;
    if(progress>.12)return;
    if(drag && event.pointerId===drag.id) {
      const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
      if(Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY)>5)drag.moved=true;
      targetYaw+=dx*settings.dragSensitivity;targetPitch=clamp(targetPitch+dy*settings.dragSensitivity,-1.15,1.15);
      drag.x=event.clientX;drag.y=event.clientY;lastPointer=null;return;
    }
    const box=canvas.getBoundingClientRect(),point={x:event.clientX-box.left,y:event.clientY-box.top};
    if(point.y<0||point.y>height){lastPointer=null;return;}
    const previous=lastPointer||point;lastPointer=point;
    if(event.target.closest('a,button')||performance.now()-lastHit<18)return;
    let hits=0;const now=performance.now();
    for(const edge of edges) {
      if(now-edge.lastTouch<220||!edge.visible)continue;
      const margin=settings.hitRadius;
      if(Math.max(previous.x,point.x)<edge.left-margin||Math.min(previous.x,point.x)>edge.right+margin||
         Math.max(previous.y,point.y)<edge.top-margin||Math.min(previous.y,point.y)>edge.bottom+margin)continue;
      for(let i=1;i<edge.points.length;i++) {
        const u=segmentNear(previous,point,edge.screen[i-1],edge.screen[i]);
        if(u!==null){collect(edge,lerp(edge.lengths[i-1],edge.lengths[i],u),now);hits++;break;}
      }
      if(hits>=4)break;
    }
    if(hits)lastHit=now;
  }
  function drawPacket(packet,dt,batch) {
    if(packet.delay>0){packet.delay-=dt;return true;}
    packet.d+=packet.speed*dt;
    const tail=packet.inward?90:130;
    if(packet.d>packet.path.total+tail) return false;
    if(packet.inward && packet.d>=packet.path.total && !packet.merged) {packet.merged=true;absorbed++;light=Math.min(1,light+.35);scaleVelocity+=.12;}
    const head=Math.min(packet.d,packet.path.total),from=Math.max(0,packet.d-tail);
    if(from>=head||packet.path.visible===false)return true;
    // Reuse projected wires. Inward routes span several wires, so project only
    // the four points needed for the moving tail.
    const path=packet.path;
    const screenPath=path.screen ? {points:path.screen,lengths:path.lengths,total:path.total} : null;
    const sample=d=>screenPath ? at(screenPath,d) : project(at(path,d));
    let previous=sample(from);
    batch.halo.moveTo(previous.x,previous.y);
    for(let i=0;i<batch.bands.length;i++) {
      const next=sample(lerp(from,head,(i+1)/batch.bands.length));
      batch.halo.lineTo(next.x,next.y);
      batch.bands[i].moveTo(previous.x,previous.y);
      batch.bands[i].lineTo(next.x,next.y);
      previous=next;
    }
    return true;
  }
  function projectEdge(edge) {
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    for(let i=0;i<edge.points.length;i++){
      const p=project(edge.points[i],edge.screen[i]);
      left=Math.min(left,p.x);right=Math.max(right,p.x);
      top=Math.min(top,p.y);bottom=Math.max(bottom,p.y);
    }
    edge.left=left;edge.right=right;edge.top=top;edge.bottom=bottom;
    edge.visible=right>=-8&&left<=width+8&&bottom>=-8&&top<=height+8;
    edge.depth=edge.screen[Math.floor(edge.screen.length/2)].z;
    return edge.visible;
  }
  function frame(now) {
    const dt=Math.min(.04,(now-lastTime)/1000);lastTime=now;
    // Read the current native scroll position in the same frame as the reveal.
    // Inertial touch scrolling may advance between scroll-event callbacks.
    updateScroll();
    // Once the intro is behind us, do not keep mutating masks, styles and HUD
    // attributes underneath the gallery. Scrolling back resumes the scene.
    if(progress>=1&&intro.classList.contains('is-revealed')){
      packets=[];requestAnimationFrame(frame);return;
    }
    const active=progress<(mobile.matches ? .86 : 1) && !document.hidden;
    const first=clamp(progress/.34),second=clamp((progress-.34)/.66);
    // First form a small aperture, then open it beyond the furthest viewport corner.
    const mobileOpen=ease(clamp(progress/.86));
    const target=mobile.matches
      ?(Math.hypot(width,height)*.5+2)*mobileOpen
      :radius*.7*ease(first)+(Math.hypot(width,height)*.51-radius*.7)*Math.pow(second,1.6);
    // Touch scrolling already has native inertia: another time-based easing lets
    // the aperture trail behind the sticky page and snap at its release point.
    hole=mobile.matches||reduced.matches?target:lerp(hole,target,1-Math.exp(-dt*22));
    if(progress===0&&hole<.1)hole=0;
    veil.style.setProperty('--portal-radius',`${hole}px`);
    aperture.style.setProperty('--aperture-size',`${hole*2+2}px`);
    aperture.style.setProperty('--aperture-opacity',mobile.matches||hole<.1?0:1-ease(clamp((progress-.34)/.26)));
    veil.style.maskImage=hole<.1?'none':'';
    veil.style.webkitMaskImage=hole<.1?'none':'';
    // Keep the real next page stationary behind the aperture until it is fully open.
    // Its document position stays intact, so normal scrolling resumes without a jump.
    if(!mobile.matches)profile.style.translate=`0 ${-Math.max(0,travel-clamp(scrollY-start,0,travel))}px`;
    veil.style.setProperty('--neural-hud',1-ease(clamp(progress/.27)));
    intro.classList.toggle('is-revealed',mobile.matches?progress>=.86:progress>=1&&Math.abs(hole-target)<3);
    document.body.dataset.neuralActive=String(progress<.8);
    orb.disabled=progress>.12;orb.tabIndex=progress>.12?-1:0;
    // Keep every visible frame alive during the reveal, including the orb pulse
    // and travelling signals. Stop only when the touch veil is fully hidden.
    if(active) {
      if(!reduced.matches)motionTime+=dt;
      yaw=lerp(yaw,targetYaw,1-Math.exp(-dt*16));pitch=lerp(pitch,targetPitch,1-Math.exp(-dt*16));
      touchZoom=lerp(touchZoom,targetTouchZoom,1-Math.exp(-dt*20));
      touchRoll=lerp(touchRoll,targetTouchRoll,1-Math.exp(-dt*20));
      ctx.clearRect(0,0,width,height);
      const ordered=edges.filter(projectEdge).sort((a,b)=>a.depth-b.depth);
      const sceneZoom=mobile.matches?touchZoom:1;
      const coreLight=ctx.createRadialGradient(width/2,height/2,radius*sceneZoom,width/2,height/2,(radius+Math.min(width,height)*.28)*sceneZoom);
      coreLight.addColorStop(0,'rgba(249,249,247,1)');
      coreLight.addColorStop(.16,'rgba(249,249,247,.86)');
      coreLight.addColorStop(.5,'rgba(249,249,247,.32)');
      coreLight.addColorStop(1,'rgba(249,249,247,0)');
      for(const edge of ordered) {
        const breath=reduced.matches?1:.92+Math.sin(now*.00035+edge.offset*.01)*.08;
        const depth=clamp(.65+edge.depth/(Math.min(width,height)*.85),.2,1.1);
        ctx.strokeStyle=`rgba(245,248,255,${clamp(edge.alpha*breath*depth,.06,.68)})`;ctx.lineWidth=edge.weight*clamp(.9+edge.depth/1000,.45,1.5);
        ctx.beginPath();edge.screen.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
        ctx.strokeStyle=coreLight;ctx.stroke();
      }
      const batch=packets.length?{halo:new Path2D(),bands:Array.from({length:3},()=>new Path2D())}:null;
      packets=packets.filter(p=>drawPacket(p,dt,batch));
      if(batch) {
        ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
        if(!mobile.matches&&!reduced.matches){
          ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=10;ctx.stroke(batch.halo);
        }
        ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=5;ctx.stroke(batch.halo);
        batch.bands.forEach((path,i)=>{
          ctx.strokeStyle=`rgba(255,255,255,${.35+i*.3})`;ctx.lineWidth=.8+i*.35;ctx.stroke(path);
        });
        ctx.restore();
      }
      light*=Math.exp(-dt*3.4);scaleVelocity+=((1-scale)*90-scaleVelocity*15)*dt;scale+=scaleVelocity*dt;
      orb.style.setProperty('--orb-light',light);orb.style.setProperty('--orb-scale',(reduced.matches?1:scale)*sceneZoom);
    } else if(progress>=1) packets=[];
    requestAnimationFrame(frame);
  }
  orb.addEventListener('click',event=>{if(event.detail>0&&(suppressClick||touchSequence||performance.now()<ignoreTouchClickUntil)){suppressClick=false;event.preventDefault();return;}suppressClick=false;broadcast();});
  veil.addEventListener('pointerdown',event=>{
    if(event.button!==0||event.pointerType==='touch'||progress>.12||event.target.closest('a'))return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,moved:false};suppressClick=false;
    event.target.setPointerCapture(event.pointerId);veil.classList.add('is-rotating');
  });
  function releaseDrag(event){if(!drag||event.pointerId!==drag.id)return;suppressClick=drag.moved;if(drag.moved)rotations++;drag=null;lastPointer=null;veil.classList.remove('is-rotating');}
  window.addEventListener('pointerup',releaseDrag);
  window.addEventListener('pointercancel',releaseDrag);
  window.addEventListener('blur',()=>{drag=null;touchGesture=null;touchSequence=false;veil.classList.remove('is-rotating');});
  window.addEventListener('pointermove',pointerMove,{passive:true});
  window.addEventListener('scroll',updateScroll,{passive:true});
  function scheduleResize(){cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(resize);}
  window.addEventListener('resize',scheduleResize);
  // On iPad, svh and responsive styles can settle after the window resize event.
  // Observe layout sizes (not transformed bounds) so pinch zoom never rebuilds
  // the geometry, while a delayed portrait layout cannot stretch the old canvas.
  const sceneResizeObserver=new ResizeObserver(scheduleResize);
  sceneResizeObserver.observe(stage);sceneResizeObserver.observe(orb);
  window.addEventListener('load',resize,{once:true});
  document.fonts.ready.then(resize);
  window.portfolioNeural={
    snapshot:()=>({width,height,radius,progress,hole,edges:edges.length,packets:packets.length,incomingCreated,absorbed,broadcasts,rotation:{yaw,pitch,dragging:!!drag,rotations},state:progress>=1?'revealed':progress>.01?'transitioning':drag?'rotating':packets.some(p=>!p.inward)?'broadcasting':packets.length?'collecting':'idle',orb:{x:width/2,y:height/2},signals:packets.slice(0,4).map(p=>({d:p.d,total:p.path.total,inward:p.inward}))}),
    touchSnapshot:()=>({enabled:mobile.matches,active:!!touchGesture,zoom:touchZoom,targetZoom:targetTouchZoom,roll:touchRoll,targetRoll:targetTouchRoll}),
    sampleEdge:(index,t)=>project(at(edges[index],edges[index].total*t))
  };
  resize();requestAnimationFrame(frame);
}
