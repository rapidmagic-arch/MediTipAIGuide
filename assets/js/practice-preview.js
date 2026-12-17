/* Shared inline preview for downloadable practice files. */
window.MEDITIP_UI = window.MEDITIP_UI || {};
window.MEDITIP_UI['practice-preview'] = function () {
  const files = window.MEDITIP_PRACTICE || {};
  // Archive display labels follow the lesson download titles; shared files appear once.
  const memberLabels = Object.freeze({
    "automation-settings.txt": "실행 요청문 | 실습 설정 요청문",
    "automation-source-drive.txt": "실행 요청문 | Drive 자료 읽기 요청문",
    "automation-source-urls.txt": "실행 요청문 | 여러 뉴스 URL 읽기 요청문",
    "automation-source-search.txt": "실행 요청문 | 실제 사건 검색 요청문",
    "automation-source-file.txt": "실행 요청문 | 가상 원문 첨부 요청문",
    "automation-card.txt": "실행 요청문 | 뉴스카드 제작 요청문",
    "automation-verify-save.txt": "실행 요청문 | 원문 검토·저장 요청문",
    "automation-skill-source.txt": "실행 요청문 | 자료 수집 스킬 만들기 요청문",
    "automation-skill-card.txt": "실행 요청문 | 카드 제작 스킬 만들기 요청문",
    "automation-skill-review-save.txt": "실행 요청문 | 검토·저장 스킬 만들기 요청문",
    "automation-skill-delivery.txt": "실행 요청문 | 알림·승인·발송 스킬 만들기 요청문",
    "automation-schedule.txt": "실행 요청문 | 5분 뒤 예약 실행 요청문",
    "automation-check-run.txt": "실행 요청문 | 예약 결과 확인·재개 요청문",
    "automation-review.txt": "실행 요청문 | 사용자 검토 요청문",
    "automation-approve.txt": "실행 요청문 | 사용자 승인 요청문",
    "automation-send.txt": "실행 요청문 | 승인된 이메일 발송 요청문",
    "automation-mail-check.txt": "실행 요청문 | 수신 메일 확인 요청문",
    "automation-finalize.txt": "실행 요청문 | 전체 통합 프롬프트 만들기 요청문",
    "automation-all-in-one.txt": "실행 요청문 | 전체 과정 한 번에 요청하기",
    "automation-source-a.txt": "입력 파일 | 가상 원문 A",
    "automation-source-b.txt": "입력 파일 | 가상 원문 B",
    "automation-card-rules.md": "입력 파일 | 카드 제작 기준 파일",
    "automation-install.txt": "실행 요청문 | Canva 설치·연결 요청문",
    "automation-open-skill-install.txt": "실행 요청문 | 공개 스킬 설치 요청문",
    "automation-collection-SKILL.md": "입력 파일 | 자료 수집 스킬 지침 예시",
    "preparation-checklist.md": "사전 준비 | 교육 전 준비 체크리스트",
    "summary-prompt.txt": "1강 | 주간 업무보고 요약 요청문",
    "report-review-prompt.txt": "1·2강 | 주간 업무보고 검토 요청문",
    "weekly-report-source.txt": "1·2·3강 | 실습용 주간 업무보고 원문",
    "personal-instruction-example.txt": "2강 | 개인 지침 예시",
    "instruction-comparison-prompt.txt": "2강 | 개인 지침 설정 전후 비교 요청문",
    "project-instruction-example.txt": "2강 | 프로젝트 지침 예시",
    "project-setup-prompt.txt": "2강 | 프로젝트 환경 구성 요청문",
    "meta-prompt-example.txt": "2강 | 메타 프롬프트 예시",
    "model-selection-prompt.txt": "3강 | 업무별 모델 선택 도움 요청문",
    "reasoning-review-prompt.txt": "3강 | 동일 조건 모델 비교 요청문",
    "reasoning-record.csv": "3강 | 모델·추론 비교 기록지",
    "RULE.txt": "4·7강 | 문서 검토 기준",
    "SRC.txt": "4·7강 | 실습용 승인 원본",
    "DRAFT.txt": "4·7강 | 실습용 변경 안내문 초안",
    "review-six-fields.txt": "4강 | 여섯 요소 검토 요청 포맷",
    "review-retry.txt": "4강 | 기존 기준 재적용·재실행 요청문",
    "plugin-selection-prompt.txt": "5강 | 업무에 맞는 플러그인 탐색 요청문",
    "drive-read-prompt.txt": "5강 | Drive 원문 확인 요청문",
    "drive-practice-source.txt": "5강 | Drive 조회 실습용 원문",
    "manual-interview-prompt.txt": "6강 | 업무 매뉴얼 작성 요청문",
    "meeting-manual-example.md": "6강 | 회의록 매뉴얼 작성 예시",
    "skill-instruction-template.md": "6강 | Skill 지침 기본 포맷",
    "skill-create-prompt.txt": "6강 | 자연어 Skill 생성 요청문",
    "skill-call-prompt.txt": "6강 | Skill 호출 요청문",
    "skill-at-call-prompt.txt": "6강 | @ 호출 실습 요청문",
    "skill-exception-test-prompt.txt": "6강 | Skill 예외 시험 요청문",
    "meeting-notes-source.txt": "6강 | 실습용 회의 메모",
    "work-review-prompt.txt": "7강 | Work 문서 검토 요청문",
    "agent-brief.txt": "7강 | 에이전트 업무 요청 포맷",
    "agent-instruction-example.txt": "7강 | 에이전트 지침 예시",
    "dot-setup-prompt.txt": "7강 | Dot 업무 환경 구성 요청문",
    "weekly-change-source.txt": "7강 | 실습용 업무 문서 변경점",
    "slack-read-prompt.txt": "7강 | Slack 내용 확인 요청문",
    "slack-thread-source.txt": "7강 | 실습용 Slack 회의 스레드",
    "schedule-prompt.txt": "7강 | 예약 작업 설정 요청문",
    "git-download-prompt.txt": "보조자료 | 교육자료 다운로드·실행 도움 요청문",
    "git-install-prompt.txt": "보조자료 | Git 설치·확인 도움 요청문",
    "git-version-command.txt": "보조자료 | Git 설치 확인 명령",
    "git-clone-command.txt": "보조자료 | Git 교육자료 받기 명령",
    "git-commands.txt": "보조자료 | Git 설치 확인·파일 비교 명령"
});
  const memberOrder = Object.keys(memberLabels);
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
      const rank = member => memberOrder.includes(member) ? memberOrder.indexOf(member) : memberOrder.length;
      [...item.members].sort((a,b)=>rank(a)-rank(b)).forEach(member=>{ const child=panel(member,base+encodeURIComponent(member),memberLabels[member] || member,true); if(child)list.append(child); }); body.append(list);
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
