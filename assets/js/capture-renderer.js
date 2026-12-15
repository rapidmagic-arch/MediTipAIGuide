/* capture-renderer: independent page component */
window.MEDITIP_UI = window.MEDITIP_UI || {};
// Resolve relative to this script, not the current HTML page.
const MEDITIP_CAPTURE_BASE = new URL("../captures/", document.currentScript.src);
window.MEDITIP_UI['capture-renderer'] = function () {
for(const f of document.querySelectorAll('figure[data-capture-id]')){const item=(window.MEDITIP_CAPTURES||{})[f.dataset.captureId];if(!item||!item.file)continue;const old=f.querySelector('.u-browser');if(!old)continue;const img=new Image();img.className='real-capture';img.alt=f.querySelector('.u-caption')?.textContent||f.dataset.captureId;img.onload=()=>{old.replaceWith(img);f.querySelectorAll('.capture-ui').forEach(x=>x.remove());f.querySelector('.u-badge').textContent='실제 화면';const n=f.querySelector('.u-guide small');if(n)n.textContent='계정에 따라 메뉴가 다를 수 있습니다.'};img.src=new URL(item.file, MEDITIP_CAPTURE_BASE).href}
};
