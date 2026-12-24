// Keep video decoders and offscreen compositing layers out of the mobile gallery.
(() => {
  const mobile=matchMedia('(max-width: 767px), (pointer: coarse)');
  const videos=[...document.querySelectorAll('.work_wrap video[data-preview-src]')];
  const stages=document.querySelectorAll('.work_trigger[data-project]');
  function loadCover(stage){
    const card=document.querySelector(`.work_item[data-project="${stage.dataset.project}"]`);
    for(const container of [stage,card]){
      container?.querySelectorAll('[data-cover]').forEach(image=>{
        const attr=image.matches('source')?'srcset':'src';
        image.setAttribute(attr,image.dataset.cover);
        image.removeAttribute('data-cover');
      });
    }
  }
  if('IntersectionObserver' in window){
    const nearby=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        loadCover(entry.target);
        nearby.unobserve(entry.target);
      }
    },{rootMargin:'150% 0px'});
    stages.forEach(stage=>nearby.observe(stage));
  }else{
    stages.forEach(loadCover);
  }
  function syncMedia(){
    videos.forEach(video=>{
      if(mobile.matches){
        video.pause();video.autoplay=false;video.preload='none';
        if(video.hasAttribute('src')){video.removeAttribute('src');video.load();}
      }
    });
  }
  syncMedia();mobile.addEventListener('change',syncMedia);
  window.addEventListener('load',()=>{
    const work=document.querySelector('.work_wrap');if(!work)return;
    window.ScrollTrigger?.config({ignoreMobileResize:true});
    const cards=[...work.querySelectorAll('.work_item')];
    const triggers=[...work.querySelectorAll('.work_trigger')];
    let bounds=[],queued=false;
    function update(){
      queued=false;
      cards.forEach((card,i)=>{
        const range=bounds[i];
        card.classList.toggle('mobile-work-offscreen',mobile.matches&&!!range&&(scrollY<range.start||scrollY>range.end));
      });
    }
    function measure(){
      bounds=triggers.map(trigger=>{
        const rect=trigger.getBoundingClientRect();
        return {start:rect.top+scrollY-innerHeight,end:rect.bottom+scrollY};
      });update();
    }
    window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update);}},{passive:true});
    window.ScrollTrigger?.addEventListener('refresh',measure);
    window.addEventListener('resize',measure);mobile.addEventListener('change',measure);
    measure();
  },{once:true});
})();
