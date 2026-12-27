(() => {
 document.body.classList.add('js-enabled');
 const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('site-nav');
 menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menu.focus()}});
 const top=document.createElement('button');top.type='button';top.className='back-top';top.textContent='Back to top';top.hidden=true;document.body.append(top);
 window.addEventListener('scroll',()=>{top.hidden=window.scrollY<700},{passive:true});top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
 if(document.body.dataset.page === 'gallery'){
  const images=Array.from(document.querySelectorAll('main img'));if(!images.length)return;
  const dialog=document.createElement('dialog');dialog.className='lightbox';dialog.setAttribute('aria-label','Screenshot viewer');
  dialog.innerHTML='<div class="viewer-toolbar"><button type="button" data-prev>Previous</button><span data-number></span><button type="button" data-next>Next</button><button type="button" data-close>Close</button></div><img alt=""><p></p>';document.body.append(dialog);
  let current=0;const show=i=>{current=(i+images.length)%images.length;const original=images[current];dialog.querySelector('img').src=original.src;dialog.querySelector('img').alt=original.alt;dialog.querySelector('p').textContent=original.alt;dialog.querySelector('[data-number]').textContent=`${current+1} / ${images.length}`};
  images.forEach((img,i)=>{const button=document.createElement('button');button.type='button';button.className='gallery-button';button.setAttribute('aria-label',`Enlarge screenshot ${i+1}`);img.before(button);button.append(img);button.addEventListener('click',()=>{show(i);dialog.showModal()})});
  dialog.querySelector('[data-prev]').addEventListener('click',()=>show(current-1));dialog.querySelector('[data-next]').addEventListener('click',()=>show(current+1));dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
 }
})();

// Keep section bookmarks from the original homepage working with clean addresses.
(() => {
 if (document.body.dataset.page !== 'home') return;
 const routes={projects:'games/',about:'history/',gallery:'gallery/',community:'community/'};
 const target=routes[location.hash.slice(1)];
 if(target) location.replace(new URL(target+location.hash,location.href).href);
})();
