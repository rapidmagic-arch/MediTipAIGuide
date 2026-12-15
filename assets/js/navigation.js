/* Shared contents tree. Native details supports keyboard and touch. */
window.MEDITIP_UI = window.MEDITIP_UI || {};
window.MEDITIP_UI.navigation = function () {
 const footer=document.querySelector('.section-footer');
 const layout=document.querySelector('.layout');
 if(footer&&layout){
   const rail=document.createElement('details');rail.className='quick-nav';
   const summary=document.createElement('summary');summary.textContent='빠른 이동';
   const links=document.createElement('nav');links.setAttribute('aria-label','빠른 이동');
   const original=[...footer.querySelectorAll('a')];
   const home=original.find(a=>a.textContent.includes('전체 메인'));
   const reference=original.find(a=>a.textContent.includes('공식 참고 자료'));
   const previous=original.find(a=>a.textContent.includes('이전 섹션'));
   const next=original.find(a=>a.textContent.includes('다음 섹션'));
   const desktop=matchMedia('(min-width:1200px)');
   const top=document.createElement('button');top.type='button';top.textContent='↑ 맨 위';
   top.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});if(!desktop.matches)rail.open=false;});
   links.append(top);
   for(const a of [previous,next,reference])if(a)links.append(a);
   if(reference&&!document.querySelector('#faq-search')){
     const q=document.createElement('a');q.href=reference.getAttribute('href').replace(/references\.html$/,'faq.html');q.textContent='Q&A';links.append(q);
   }
   if(home)links.append(home);
   const printButton=document.querySelector('.sidebar .printbtn');
   if(printButton){const p=document.createElement('button');p.type='button';p.className='quick-print';p.textContent='인쇄 / PDF 저장';p.addEventListener('click',()=>{if(!desktop.matches)rail.open=false;window.print();});links.append(p);}
   rail.append(summary,links);layout.append(rail);layout.classList.add('has-quick-nav');footer.remove();
   const resize=()=>{rail.open=desktop.matches;};resize();desktop.addEventListener('change',resize);
   rail.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desktop.matches&&rail.open){rail.open=false;summary.focus();}});
   links.addEventListener('click',e=>{if(e.target.closest('a')&&!desktop.matches)rail.open=false;});
 }
 const shell=document.querySelector('.contents-shell');if(!shell)return;
 const mobile=window.matchMedia('(max-width:900px)'); const nav=shell.querySelector('.contents-tree');
 if(mobile.matches)shell.open=false;
 function sync(){const hash=location.hash;nav.querySelectorAll('[aria-current="location"]').forEach(a=>a.removeAttribute('aria-current'));if(!hash)return;const current=[...nav.querySelectorAll('a[href^="#"]')].find(a=>a.getAttribute('href')===hash);if(current){current.setAttribute('aria-current','location');let p=current.parentElement;while(p&&p!==shell){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement;}}}
 nav.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(mobile.matches)shell.open=false;if(a.getAttribute('href')?.startsWith('#')){requestAnimationFrame(sync);}});
 window.addEventListener('hashchange',sync);sync();
};
