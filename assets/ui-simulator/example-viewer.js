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
 $('#example-status').textContent=item.kind==='reference'?'화면 예시입니다. 아래 순서에 따라 확인하세요.':'대화 예시입니다. 아래 순서와 결과를 확인하세요.';
 $('#example-screen').innerHTML=item.html;
 const figure=$('#example-screen figure');
 figure.dataset.viewerScreen=id;
 // Figure markup is trusted build-time content; simulated controls stay inert in the example viewer.
 figure.querySelectorAll('.u-browser').forEach(el=>{el.inert=true;});
 for(const res of item.resources){const a=document.createElement('a');a.href='../practice/'+encodeURIComponent(res.name);a.setAttribute('download','');const b=document.createElement('b');b.textContent=res.label;a.append(b);$('#example-files').append(a);}
 if(item.resources.length){$('#example-material').hidden=false;window.MEDITIP_UI['practice-preview']();window.MEDITIP_UI['clipboard']();}
})();
