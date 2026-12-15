/* clipboard: independent page component */
window.MEDITIP_UI = window.MEDITIP_UI || {};
window.MEDITIP_UI['clipboard'] = function () {
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{const originalLabel=b.dataset.originalLabel || (b.dataset.originalLabel=b.textContent);const pre=b.closest('.codebox').querySelector('pre');const prompt=(pre.classList.contains('practice-original') || b.closest('.codebox').hasAttribute('data-practice-file'))?pre.textContent:pre.innerText;const sample=b.dataset.copySource && document.getElementById(b.dataset.copySource);const t=sample ? '연습 자료:\n'+sample.innerText+'\n\n요청:\n'+prompt : prompt;let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{ok=document.execCommand('copy')}catch(_){}a.remove()}b.textContent=ok?'복사됨':'직접 복사';setTimeout(()=>b.textContent=originalLabel,1400)}));
};
