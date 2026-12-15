/* Shared contents tree. Native details supports keyboard and touch. */
window.MEDITIP_UI = window.MEDITIP_UI || {};
window.MEDITIP_UI.navigation = function () {
 const shell=document.querySelector('.contents-shell');if(!shell)return;
 const mobile=window.matchMedia('(max-width:900px)'); const nav=shell.querySelector('.contents-tree');
 if(mobile.matches)shell.open=false;
 function sync(){const hash=location.hash;nav.querySelectorAll('[aria-current="location"]').forEach(a=>a.removeAttribute('aria-current'));if(!hash)return;const current=[...nav.querySelectorAll('a[href^="#"]')].find(a=>a.getAttribute('href')===hash);if(current){current.setAttribute('aria-current','location');let p=current.parentElement;while(p&&p!==shell){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement;}}}
 nav.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(mobile.matches)shell.open=false;if(a.getAttribute('href')?.startsWith('#')){requestAnimationFrame(sync);}});
 window.addEventListener('hashchange',sync);sync();
};
