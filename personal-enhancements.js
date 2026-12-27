// Small accessibility additions to the existing interaction runtime.
// Navigation, scrolling, transitions, particle states and Flip animations remain owned by it.
(() => {
  const returnKey='portfolio-work-return';
  const isHome=!!document.querySelector('#work');
  const touchNavigation=matchMedia('(max-width: 767px), (pointer: coarse)');
  const plainClick=event=>event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;
  const scroller=()=>window.lenis||(typeof lenis!=='undefined'?lenis:null);
  const readReturn=()=>{try{return JSON.parse(sessionStorage.getItem(returnKey));}catch{return null;}};
  const revealReturn=()=>document.documentElement.removeAttribute('data-portfolio-restoring');
  if(isHome){
    const nav=document.querySelector('.nav_wrap'),profile=document.querySelector('#info');
    let navFrame=0;
    const updateNav=()=>{navFrame=0;if(!profile||!nav)return;const r=profile.getBoundingClientRect();nav.classList.toggle('profile-nav',r.top<120&&r.bottom>120&&document.body.dataset.neuralActive!=='true')};
    window.addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(updateNav)},{passive:true});
    window.addEventListener('resize',updateNav);window.addEventListener('load',updateNav);updateNav();
    // Home aliases such as /#top stay in this document. The mirrored runtime
    // treats any href not starting with # as an exit and leaves its curtain up.
    document.addEventListener('click',event=>{
      const link=event.target.closest('a[href]');
      if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.target==='_blank')return;
      const destination=new URL(link.href,location.href);
      if(destination.origin!==location.origin||destination.hash!=='#top'||!['/','/index.html','/portfolio-v2.html'].includes(destination.pathname))return;
      event.preventDefault();event.stopImmediatePropagation();
      if(link.closest('.mobile_menu'))document.querySelector('.menu_btn')?.click();
      const controller=scroller();
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(controller){controller.start();controller.scrollTo(0,{duration:reduced?0:1.1,immediate:reduced,force:true});}
      else window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});
      history.replaceState(history.state,'',location.pathname+location.search+'#top');
    },true);
    // Save both the history entry and the source URL before the native exit animation.
    document.addEventListener('click',event=>{
      const link=event.target.closest('a[href]');
      if(!link||!plainClick(event)||link.target==='_blank'||link.hasAttribute('download'))return;
      const destination=new URL(link.href,location.href);
      const match=destination.origin===location.origin&&destination.pathname.match(/^\/projects\/([^/]+)\.html$/);
      if(!match)return;
      const water=link.closest('.water-works');
      const source=new URL(location.href);source.searchParams.delete('returnWork');
      if(source.hash==='#more'&&link.closest('.water-case'))source.hash='';
      const position={id:match[1],home:source.pathname+source.search+source.hash,y:scrollY,stage:!!water};
      if(link.matches('.film-row'))position.rowTop=link.getBoundingClientRect().top/innerHeight;
      // Keep the return target in the actual history URL on touch devices. Safari
      // can recreate an evicted document as a reload and discard transient state.
      const returnURL=new URL(source);
      if(touchNavigation.matches)returnURL.searchParams.set('returnWork',position.id);
      try{sessionStorage.setItem(returnKey,JSON.stringify(position));history.replaceState({...history.state,portfolioReturn:position},'',returnURL.pathname+returnURL.search+returnURL.hash);}catch{}
      // Keep the current frame while the case document arrives. The incoming page supplies its own loading caption.
      event.stopImmediatePropagation();
    },true);
  }else{
    const position=readReturn(),back=document.querySelector('.back_btn_wrap');
    const current=location.pathname.match(/^\/projects\/([^/]+)\.html$/)?.[1];
    if(position&&back&&position.id===current){
      const home=new URL(position.home,location.origin);
      if(home.origin===location.origin&&['/','/index.html','/portfolio-v2.html'].includes(home.pathname)){
        home.hash='';home.searchParams.set('returnWork',position.id);
        back.href=home.pathname+home.search;
      }
    }
  }
  function restoreWorkPosition(persisted=false){
    if(!isHome)return;
    const url=new URL(location.href),requested=url.searchParams.get('returnWork');
    const navigation=performance.getEntriesByType('navigation')[0];
    if(!requested&&url.hash==='#more'&&!(persisted||navigation?.type==='back_forward'&&history.state?.portfolioReturn)){
      const apply=()=>{
        const el=document.getElementById('more');if(!el)return;
        window.dispatchEvent(new CustomEvent('water-restore',{detail:{id:'resonance'}}));
        const y=el.getBoundingClientRect().top+scrollY;
        if(scroller())scroller().scrollTo(y,{immediate:true,force:true});else window.scrollTo(0,y);
        window.ScrollTrigger?.update();revealReturn();
      };
      history.scrollRestoration='manual';
      document.fonts.ready.then(()=>{apply();requestAnimationFrame(()=>{apply();requestAnimationFrame(apply)})});
      return;
    }
    if(!persisted&&!requested&&navigation?.type==='reload'&&!url.hash){
      const reset=()=>{if(scroller())scroller().scrollTo(0,{immediate:true,force:true});else window.scrollTo(0,0);window.ScrollTrigger?.update();};
      reset();requestAnimationFrame(reset);revealReturn();return;
    }
    const stored=readReturn();
    const sameHome=stored?.home&&new URL(stored.home,location.origin).pathname===location.pathname;
    const position=requested&&/^[a-z0-9-]+$/.test(requested)?(stored?.id===requested?stored:{id:requested,stage:true,offset:.08,y:0}):(persisted||navigation?.type==='back_forward')?(history.state?.portfolioReturn||(sameHome?stored:null)):null;
    if(!position||requested&&requested!==position.id){revealReturn();return;}
    document.documentElement.setAttribute('data-portfolio-restoring','');
    if(persisted&&window.gsap){
      gsap.killTweensOf('.transition_column_top,.transition_column_bottom');
      gsap.set('.transition_wrap',{display:'flex'});
      gsap.set('.transition_column_top,.transition_column_bottom',{yPercent:0});
    }
    history.scrollRestoration='manual';
    const begin=performance.now();
    const restore=()=>{
      const ready=scroller()&&document.body.classList.contains('work-transitions-refined');
      if(!ready&&performance.now()-begin<5000){requestAnimationFrame(restore);return;}
      window.ScrollTrigger?.refresh();scroller()?.resize?.();
      const target={id:position.id,rowTop:position.rowTop};
      if(position.stage)window.dispatchEvent(new CustomEvent('water-restore',{detail:target}));
      const y=target.y??position.y??0;
      const apply=()=>{
        if(scroller())scroller().scrollTo(y,{immediate:true,force:true});else window.scrollTo(0,y);
        window.ScrollTrigger?.update();
      };
      apply();requestAnimationFrame(()=>{apply();requestAnimationFrame(()=>{
        revealReturn();
        // A cached document has no fresh native entrance timeline. Replay the
        // same staggered columns after restoring the work underneath the cover.
        if(persisted&&window.gsap){
          const entrance=gsap.timeline({onComplete:()=>gsap.set('.transition_wrap',{display:'none'})});
          entrance.timeScale(touchNavigation.matches?1.6:1);
          entrance.to('.transition_column_top',{yPercent:-100,duration:.5,ease:'power2.out',stagger:.1},0);
          entrance.to('.transition_column_bottom',{yPercent:100,duration:.5,ease:'power2.out',stagger:.1},0);
        }
      });});
      if(requested){url.searchParams.delete('returnWork');history.replaceState({...history.state,portfolioReturn:position},'',url.pathname+url.search+url.hash);}
    };
    document.fonts.ready.then(()=>requestAnimationFrame(restore));
  }
  window.addEventListener('pageshow',event=>{if(event.persisted)restoreWorkPosition(true);});
  document.addEventListener('click',event=>{
    const link=event.target.closest('.profile-contact-link');
    const target=link&&document.querySelector('#contact');
    if(!target)return;
    event.preventDefault();event.stopPropagation();
    const scroller=window.lenis||(typeof lenis!=='undefined'?lenis:null);
    if(scroller)scroller.scrollTo(target,{duration:1.35,force:true});
    else target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  },true);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const lightbox = document.querySelector('.lightbox');
    if (lightbox && getComputedStyle(lightbox).display !== 'none') {
      // Clicking the existing backdrop invokes its own return-to-grid Flip animation.
      lightbox.click();
    }
  });
  window.addEventListener('load', () => {
    // The mirrored runtime reloads BFCache pages; retain the browser's document instead.
    window.onpageshow=null;
    restoreWorkPosition();
    if(document.body.classList.contains('is-single-project')){
      const hero=document.querySelector('.project_hero_wrap'),player=hero.querySelector('.single-project-player'),toggle=hero.querySelector('.single-project-info-toggle');
      ScrollTrigger.getAll().forEach(trigger=>{if(trigger.trigger===hero){const animation=trigger.animation;trigger.kill();animation?.kill();}});
      const showInfo=visible=>{hero.classList.toggle('is-info-hidden',!visible);toggle.setAttribute('aria-expanded',String(visible));toggle.textContent=visible?'收起介绍 −':'作品介绍 ＋';document.querySelector('.project_info_wrap').inert=!visible;};
      toggle.addEventListener('click',()=>showInfo(toggle.getAttribute('aria-expanded')!=='true'));
      player.addEventListener('play',()=>showInfo(false));
      document.querySelectorAll('.single-project-play').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();showInfo(false);player.play().catch(()=>{});}));
      document.querySelectorAll('[data-film-src]').forEach(button=>button.addEventListener('click',()=>{
        player.pause();player.src=button.dataset.filmSrc;player.poster=button.dataset.filmPoster;player.load();
        document.querySelectorAll('[data-film-src]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
        showInfo(false);player.play().catch(()=>{});
      }));
    }
    // Match the original 0.3s character roll and 0.2s stagger, one clipped line
    // at a time. Re-measure actual wrapping whenever the available width changes.
    document.querySelectorAll('.work_title_wrap .is-wrapped-title').forEach(link=>{
      const text=link.querySelector('.link_text'),label=text.textContent;
      link.setAttribute('aria-label',`${label}，查看作品`);
      let timeline,lastWidth=0,frame=0;
      const chars=value=>Array.from(value,character=>{
        const span=document.createElement('span');span.className='wrapped-title-char';span.textContent=character;return span;
      });
      const build=()=>{
        timeline?.kill();text.replaceChildren(...chars(label));
        const lines=[];let top;
        [...text.children].forEach(span=>{
          const y=span.offsetTop;
          if(top===undefined||Math.abs(y-top)>2){lines.push('');top=y;}
          lines[lines.length-1]+=span.textContent;
        });
        lines.forEach((value,i)=>{
          if(i<lines.length-1&&/[（(“「《]$/.test(value)){
            lines[i]=value.slice(0,-1);lines[i+1]=value.slice(-1)+lines[i+1];
          }
        });
        text.replaceChildren();text.setAttribute('aria-hidden','true');
        timeline=gsap.timeline({paused:true});
        const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
        lines.forEach((value,i)=>{
          const row=document.createElement('span');row.className='wrapped-title-line';
          const first=document.createElement('span');first.className='wrapped-title-layer';first.append(...chars(value));
          const second=first.cloneNode(true);second.classList.add('is-copy');row.append(first,second);text.append(row);
          const options={yPercent:-100,duration:reduced?.01:.3,stagger:{amount:reduced?0:.2}};
          timeline.to(first.children,options,reduced?0:i*.42);
          timeline.fromTo(second.children,{yPercent:100},{...options,yPercent:0},reduced?0:i*.42);
        });
        lastWidth=link.clientWidth;
        if(link.matches(':hover,:focus-visible'))timeline.progress(1);
      };
      link.addEventListener('mouseenter',()=>timeline?.restart());
      link.addEventListener('mouseleave',()=>timeline?.reverse());
      link.addEventListener('focus',()=>timeline?.restart());
      link.addEventListener('blur',()=>timeline?.reverse());
      document.fonts.ready.then(build);
      new ResizeObserver(()=>{
        if(Math.abs(link.clientWidth-lastWidth)<1)return;
        cancelAnimationFrame(frame);frame=requestAnimationFrame(build);
      }).observe(link);
    });
    // The circular opening now reveals the whole profile. The old reversible
    // side-photo wipe uses pre-portal scroll positions and can hide the photos again.
    if(document.body.classList.contains('has-neural-hero')&&window.ScrollTrigger&&window.gsap){
      ScrollTrigger.getAll().forEach(trigger=>{
        const timeline=trigger.animation;
        if(timeline?.getChildren?.().some(tween=>tween.targets?.().some(target=>target.classList?.contains('info_visual_small')))){
          trigger.kill();timeline.kill();
        }
      });
      gsap.set('.profile-section .info_visual_small',{clipPath:'inset(0% 0% 0% 0%)'});
    }
    if(isHome)document.body.classList.add('work-transitions-refined');
    document.querySelectorAll('.archive-more').forEach(details=>{
      details.addEventListener('toggle',()=>requestAnimationFrame(()=>{
        window.ScrollTrigger?.refresh();
        window.lenis?.resize?.();
      }));
    });
    document.querySelectorAll('.featured_item').forEach(item => {
      item.addEventListener('focusin', () => window.jQuery?.(item).trigger('mouseenter'));
      item.addEventListener('focusout', event => {
        if (!item.contains(event.relatedTarget)) window.jQuery?.(item).trigger('mouseleave');
      });
    });
  }, {once:true});
})();
