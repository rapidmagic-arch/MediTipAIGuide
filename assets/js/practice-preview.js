/* Shared inline preview for downloadable practice files. */
window.MEDITIP_UI = window.MEDITIP_UI || {};
window.MEDITIP_UI['practice-preview'] = function () {
  const files = window.MEDITIP_PRACTICE || {};
  // Lesson input, copy and download preview use the same bundled source.
  document.querySelectorAll('.codebox[data-practice-file]').forEach(box => {
    const item = files[box.dataset.practiceFile];
    const target = box.querySelector('pre code') || box.querySelector('pre');
    if (item?.kind === 'text' && target) target.textContent = item.text;
  });
  const make = (tag, cls, text) => { const el = document.createElement(tag); if(cls) el.className=cls; if(text!==undefined) el.textContent=text; return el; };
  // 배포 대상 파일이 GitHub에 실제 등록되었음을 확인한 뒤 published를 true로 변경합니다.
  // 로컬 시안에서는 원래 파일과 내부 열람 기능을 그대로 사용합니다.
  const distribution = Object.freeze({repository: 'https://github.com/rapidmagic-arch/MediTipAIGuide', ref: 'main', published: false});
  const link = (href, name, text) => {
    const a=make('a','practice-download',distribution.published?'GitHub에서 파일 받기 ↗':text);
    if (distribution.published) {
      a.href=distribution.repository+'/blob/'+encodeURIComponent(distribution.ref)+'/assets/practice/'+encodeURIComponent(name);
      a.target='_blank'; a.rel='noopener noreferrer';
      a.title='GitHub 파일 페이지에서 원본 다운로드 버튼을 이용하세요.';
    } else { a.href=href; a.download=name; }
    return a;
  };
  // Download exact bundled UTF-8 bytes, not the file:// URL. A direct file URL
  // may navigate instead of downloading in browsers that restrict local origins.
  // Keep native ZIP download unchanged; the ZIP contains the same source files.
  document.addEventListener('click', event => {
    const a = event.target.closest('a[download]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (!/(?:^|\/)practice\//.test(href)) return;
    const name = decodeURIComponent(href.split('/').pop());
    const item = files[name];
    if (!item || item.kind !== 'text') return;
    event.preventDefault();
    const save = document.createElement('a');
    const url = URL.createObjectURL(new Blob([item.bom ? "\uFEFF" : "", item.text], {type: 'application/octet-stream'}));
    save.href = url;
    save.download = name;
    save.hidden = true;
    document.body.appendChild(save);
    try { save.click(); } finally {
      save.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  });
  function panel(name, href, label, nested=false) {
    const item=files[name]; if(!item) return null;
    const details=make('details','practice-preview'+(nested?' practice-member':''));
    const summary=make('summary','practice-trigger');
    const icon=make('span','practice-file-mark',item.kind==='archive'?'ZIP':name.split('.').pop().toUpperCase()); icon.setAttribute('aria-hidden','true');
    const info=make('span','practice-file-info'); info.append(make('strong','',label),make('small','',name));
    const state=make('span','practice-state'); state.append(make('span','practice-closed','내용 보기'),make('span','practice-open','닫기'));
    summary.append(icon,info,state); details.append(summary);
    const body=make('div','practice-preview-body');
    const tools=make('div','practice-preview-tools');
    if(item.kind==='text') {
      const copy=make('button','copy','내용 복사'); copy.type='button';
      // Existing clipboard component binds after rendering and reads the pre element.
      const box=make('div','codebox practice-codebox'); const bar=make('div','codebar');
      bar.append(make('span','',name+' · 원본 내용'),copy,link(href,name,'파일 다운로드'));
      box.append(bar,make('pre','practice-original',item.text)); body.append(box);
    } else {
      tools.append(make('span','practice-archive-note',`${item.members.length}개 파일 · 항목을 눌러 내용 확인`),link(href,name,'전체 ZIP 다운로드')); body.append(tools);
      const list=make('div','practice-member-list'); const base=href.slice(0,href.lastIndexOf('/')+1);
      item.members.forEach(member=>{ const child=panel(member,base+encodeURIComponent(member),member,true); if(child)list.append(child); }); body.append(list);
    }
    details.append(body); return details;
  }
  document.querySelectorAll('a[download]:not([data-direct-practice])').forEach(a=>{
    const href=a.getAttribute('href'); if(!href || !/(?:^|\/)practice\//.test(href)) return;
    const name=decodeURIComponent(href.split('/').pop()); if(!files[name]) return;
    const label=(a.querySelector('b')?.textContent || a.textContent).replace(/\s*[↓↗→]\s*$/,'').replace(/\s*받기$/,'').trim();
    const d=panel(name,href,label); if(d)a.replaceWith(d);
  });
};
