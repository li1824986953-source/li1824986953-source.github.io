// Supporting contact details enter gently; the QR uses a centered aperture reveal.
document.querySelectorAll('.footer_wrap').forEach(footer=>{
  if(!Element.prototype.animate||!window.IntersectionObserver)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const groups=[];
  const qr=footer.querySelector('.contact-qr');
  if(qr){qr.classList.add('contact-qr-reveal');groups.push({element:qr,observe:qr.parentElement,items:[qr],qr:true,visible:false,animations:[]});}
  footer.querySelectorAll('.contact-footer-row').forEach((element,index)=>{
    const items=[...element.querySelectorAll('.contact-footer-number,:scope > a,h3,li')];
    items.forEach(item=>item.classList.add('contact-text-reveal'));
    groups.push({element,items,delay:index*65,visible:false,animations:[]});
  });
  function cancel(group){group.animations.forEach(animation=>animation.cancel());group.animations=[];}
  function reveal(group,animate=true){
    if(group.element.dataset.revealState==='shown'||group.element.dataset.revealState==='running')return;
    cancel(group);
    group.items.forEach(item=>item.classList.add('is-revealed'));
    group.element.dataset.revealState=animate&&!reduced.matches?'running':'shown';
    if(!animate||reduced.matches)return;
    group.animations=group.items.map((item,index)=>item.animate(group.qr?[
      {clipPath:'inset(48% 48% 48% 48%)',transform:'scale(.94)'},
      {clipPath:'inset(0% 0% 0% 0%)',transform:'scale(1)'}
    ]:[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{
      duration:group.qr?850:550,delay:group.qr?100:group.delay+index*65,
      easing:'cubic-bezier(.22,1,.36,1)',fill:'both'
    }));
    Promise.all(group.animations.map(animation=>animation.finished)).then(()=>{
      group.element.dataset.revealState='shown';cancel(group);
    }).catch(()=>{});
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      const group=groups.find(group=>(group.observe||group.element)===entry.target);
      group.visible=entry.isIntersecting;
      if(entry.isIntersecting&&entry.intersectionRatio>=.18){reveal(group);}
      else if(!entry.isIntersecting&&!reduced.matches){
        cancel(group);group.items.forEach(item=>item.classList.remove('is-revealed'));
        group.element.dataset.revealState='waiting';
      }
    });
  },{threshold:[0,.18],rootMargin:'0px 0px -4% 0px'});
  groups.forEach(group=>observer.observe(group.observe||group.element));
  footer.classList.add('contact-reveal-ready');
  const sync=()=>groups.forEach(group=>{
    if(reduced.matches){reveal(group,false);cancel(group);group.element.dataset.revealState='shown';}
    else{const rect=group.element.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight)reveal(group,false);}
  });
  reduced.addEventListener('change',sync);sync();
  footer.addEventListener('focusin',event=>{
    const group=groups.find(group=>group.element.contains(event.target));
    if(group){cancel(group);group.element.dataset.revealState='waiting';reveal(group,false);}
  });
});
