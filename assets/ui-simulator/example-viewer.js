/* Screen-specific read-through: no external execution or account access. */
(() => {
 const id=new URLSearchParams(location.search).get('screen');
 const all=window.MEDITIP_EXAMPLES||{};
 const item=Object.prototype.hasOwnProperty.call(all,id)?all[id]:null;
 const $=s=>document.querySelector(s);
 if(!item){$('#example-status').textContent='해당 예제 화면을 찾지 못했습니다. 교육자료 홈에서 다시 선택하세요.';return;}
 const back='../../pages/'+item.page+'#'+id;
 $('#example-back').href=back;$('#example-back-bottom').href=back;
 $('#example-id').textContent=id;$('#example-title').textContent=item.title;
 document.title=item.title+' · MEDiTIP';
 $('#example-status').textContent='접근 경로를 먼저 읽고, 노란 점선과 화살표가 표시하는 부분을 순서대로 확인하세요. 예시 화면이므로 실제 메뉴를 열거나 계정을 변경하지 않습니다.';
 $('#example-screen').innerHTML=item.html;
 const figure=$('#example-screen figure');
 figure.dataset.viewerScreen=id;
 // Figure markup is trusted build-time content; simulated controls stay inert in the example viewer.
 figure.querySelectorAll('.u-browser').forEach(el=>{el.inert=true;});
 const browser=figure.querySelector('.u-browser');const panel=$('#example-guide');const steps=item.guidedSteps||[];let index=0;let current=null;let frame=0;
 const overlay=document.createElement('div');overlay.className='ex-overlay';overlay.hidden=true;overlay.innerHTML='<svg aria-hidden="true"><defs><marker id="ex-arrow-tip" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6" fill="none" stroke="#ffd166" stroke-width="1.4"/></marker></defs><path marker-end="url(#ex-arrow-tip)"/></svg><button type="button" class="ex-ring" aria-label="강조된 항목 확인하고 다음 단계"></button><div class="ex-caption" aria-hidden="true"></div>';document.body.append(overlay);
 function paint(){frame=0;if(!current){overlay.hidden=true;return}const rect=current.getBoundingClientRect(),bound=browser.getBoundingClientRect(),strip=panel.getBoundingClientRect();let left=Math.max(rect.left,bound.left,4),right=Math.min(rect.right,bound.right,innerWidth-4),top=Math.max(rect.top,bound.top,Math.max(4,strip.bottom+4)),bottom=Math.min(rect.bottom,bound.bottom,innerHeight-4);if(right-left<8||bottom-top<8){overlay.hidden=true;return}overlay.hidden=false;const ring=overlay.querySelector('.ex-ring'),cap=overlay.querySelector('.ex-caption');Object.assign(ring.style,{left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px'});cap.textContent=`${index+1} / ${steps.length} · 확인할 부분`;const w=cap.offsetWidth,h=cap.offsetHeight;let cx=Math.max(8,Math.min(right-w,innerWidth-w-8)),cy=top-h-22;if(cy<strip.bottom+4)cy=bottom+22;if(cy+h>innerHeight-4)cy=Math.min(top+8,bottom-h);Object.assign(cap.style,{left:cx+'px',top:Math.max(4,cy)+'px'});const x=Math.max(left+8,Math.min((left+right)/2,right-8));const fromY=cy<top?cy+h:cy, toY=cy<top?top:bottom;overlay.querySelector('path[marker-end]').setAttribute('d',`M ${cx+w/2} ${fromY} L ${x} ${toY}`);}
 function queue(){if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(paint)}
 function show(i,scroll=true){index=i;const st=steps[index];current=st?browser.querySelectorAll(st.selector)[st.index]:null;$('#ex-prev').disabled=index===0;$('#ex-next').disabled=index>=steps.length||!current;$('#ex-progress').textContent=st?`${index+1} / ${steps.length} 단계 · `:'안내 완료 · ';$('#ex-detail').textContent=st?st.label:'예시의 모든 확인 단계를 완료했습니다.';$('#ex-next').textContent=index===steps.length-1?'확인 완료':'확인하고 다음';if(!current){overlay.hidden=true;return}if(current&&scroll){current.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});requestAnimationFrame(()=>{if(current){const rr=current.getBoundingClientRect(),pr=panel.getBoundingClientRect();if(rr.top<pr.bottom+4&&rr.height<innerHeight-pr.bottom)window.scrollBy(0,rr.top-pr.bottom-16);}queue()})}else queue()}
 function next(){if(index<steps.length&&current)show(index+1,index+1<steps.length)}
 $('#ex-next').addEventListener('click',next);overlay.querySelector('.ex-ring').addEventListener('click',next);$('#ex-prev').addEventListener('click',()=>show(Math.max(0,index-1)));$('#ex-reset').addEventListener('click',()=>show(0));window.addEventListener('scroll',queue,true);window.addEventListener('resize',queue);new ResizeObserver(queue).observe(browser);if(steps.length){panel.hidden=false;show(0)}
 for(const res of item.resources){const a=document.createElement('a');a.href='../practice/'+encodeURIComponent(res.name);a.setAttribute('download','');const b=document.createElement('b');b.textContent=res.label;a.append(b);$('#example-files').append(a);}
 if(item.resources.length){$('#example-material').hidden=false;window.MEDITIP_UI['practice-preview']();window.MEDITIP_UI['clipboard']();}
})();
