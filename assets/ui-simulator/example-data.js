/* Screen-specific examples and guided inspection steps. */
window.MEDITIP_EXAMPLES = {
  "A11-2": {
    "page": "git.html",
    "title": "Windows PowerShell에서 Git 설치 확인",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A11-2\" id=\"A11-2\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">Windows PowerShell에서 Git 설치 확인</div><div class=\"screen-path\"><b>접근 경로</b>Windows 시작 메뉴에서 PowerShell을 검색하고 엽니다. → git --version을 입력한 뒤 Enter를 누릅니다. → 버전이 표시되면 Git 설치가 확인됩니다.</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"win-ref\"><div class=\"win-search\">⌕　PowerShell</div><div class=\"win-result\"><span class=\"win-icon\">&gt;_</span><div><b>Windows PowerShell</b><small>시스템</small></div><span>열기 ↗</span></div></div><div class=\"u-terminal terminal-ref\"><div>　Windows PowerShell　　×　＋</div><pre>Windows PowerShell 5.1\nCopyright (C) Microsoft Corporation. All rights reserved.\n\nPS C:\\Users\\Student&gt; <span class=\"terminal-command\">git --version</span>\ngit version 2.52.0.windows.1\nPS C:\\Users\\Student&gt;</pre></div><p class=\"ref-footnote\">버전 번호는 설치된 버전에 따라 달라집니다.</p></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>Windows 시작 메뉴에서 PowerShell을 검색하고 엽니다.</li><li>git --version을 입력한 뒤 Enter를 누릅니다.</li><li>버전이 표시되면 Git 설치가 확인됩니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "git-commands.txt",
        "label": "Git 설치 확인·파일 비교 명령"
      },
      {
        "name": "git-install-prompt.txt",
        "label": "Git 설치·확인 도움 요청문"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".win-result",
        "index": 0,
        "label": "Windows 시작 메뉴에서 PowerShell을 검색하고 엽니다."
      },
      {
        "selector": ".terminal-command",
        "index": 0,
        "label": "git --version을 입력한 뒤 Enter를 누릅니다."
      },
      {
        "selector": ".terminal-ref pre",
        "index": 0,
        "label": "버전이 표시되면 Git 설치가 확인됩니다."
      }
    ]
  },
  "A09-1": {
    "page": "lesson-06.html",
    "title": "업무 지식 추출 대화와 매뉴얼 초안",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A09-1\" id=\"A09-1\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">업무 지식 추출 대화와 매뉴얼 초안</div><div class=\"screen-path\"><b>접근 경로</b>Chat → 반복 업무 설명 → 필요한 기준에 답변 → 매뉴얼 초안 검토</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-user\"><span class=\"u-num\">1</span>매주 문의 처리 개선 회의가 끝나면 참석자 메모를 받아 결정사항과 실행과제를 정리해. 담당자·기한이 없는 과제는 미정으로 남기고, 시범 운영 확정과 정식 배포 확정을 구분하고 싶어. 참석자 확인이 끝나야 팀 공유 폴더에 올리는 방식이야. 이 업무를 매뉴얼로 만들기 위해 필요한 기준을 질문하고, 내 답변으로 목적·입력·판단 기준·절차·예외·권한·완료 조건이 포함된 초안을 작성해 줘.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><p>시범 운영 합의와 정식 배포 승인을 어떻게 구분할까요? 담당자·기한이 비었을 때와 참석자 확인 기록이 없을 때는 어떻게 처리할까요?</p></div><div class=\"u-user\"><span class=\"u-num\">3</span>담당자·기한은 미정으로 남기고, 시범 운영과 정식 배포를 구분해. 참석자 확인 기록 전에는 초안으로 표시하고 저장·공유하지 않아. 과제별 발언 시각도 남겨 줘.</div><div class=\"u-box\"><div class=\"u-title\">업무 매뉴얼 초안</div><div class=\"u-row\"><span>목적</span><span class=\"u-value\">문의 처리 개선 회의의 후속 과제 추적</span></div><div class=\"u-row\"><span>입력</span><span class=\"u-value\">참석자 메모, 발언 시각, 확인 기록</span></div><div class=\"u-row\"><span>절차</span><span class=\"u-value\">결정·할 일·미정 분류, 담당자·기한·근거 대조</span></div><div class=\"u-row\"><span>예외</span><span class=\"u-value\">누락은 미정; 확인 기록 없음 → 초안, 저장·공유 보류</span></div><div class=\"u-row\"><span><span class=\"u-num\">4</span>결과/완료</span><span class=\"u-value\">원문과 분류 대조, 미정 항목 및 확인 상태 표시</span></div></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>반복 업무와 목적을 설명합니다.</li><li>AI가 필요한 기준을 질문합니다.</li><li>실제 판단 기준을 답변합니다.</li><li>매뉴얼 초안을 검토합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "manual-interview-prompt.txt",
        "label": "업무 매뉴얼 작성 요청문"
      },
      {
        "name": "meeting-manual-example.md",
        "label": "업무 매뉴얼 기본 포맷"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "반복 업무와 목적을 설명합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "AI가 필요한 기준을 질문합니다."
      },
      {
        "selector": ".u-user",
        "index": 1,
        "label": "실제 판단 기준을 답변합니다."
      },
      {
        "selector": ".u-box",
        "index": 0,
        "label": "매뉴얼 초안을 검토합니다."
      }
    ]
  },
  "A09-4": {
    "page": "lesson-06.html",
    "title": "정상 회의록과 검토 기록 없는 예외 요청의 결과 예시",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A09-4\" id=\"A09-4\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">정상 회의록과 검토 기록 없는 예외 요청의 결과 예시</div><div class=\"screen-path\"><b>접근 경로</b>Chat → 생성된 Skill 호출 → 정상·예외 입력 시험</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-box\"><div class=\"u-title\">정상 시험</div><div class=\"u-user\"><span class=\"u-num\">1</span>회의록 정리 Skill로 12/11 문의 처리 개선 회의 메모를 정리해 줘. 결정·할 일·담당자·기한·미정을 원문 시각과 함께 표시해.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><div class=\"u-table-wrap\"><table class=\"u-table\"><thead><tr><th>구분</th><th>내용</th><th>담당</th><th>기한</th><th>근거 시각</th></tr></thead><tbody><tr><td>확정 결정</td><td>양식 A안 시범 운영</td><td>—</td><td>—</td><td>10:00</td></tr><tr><td>할 일</td><td>고객사 안내문 초안 작성</td><td>이서윤</td><td>12/15</td><td>10:08</td></tr><tr><td>할 일</td><td>양식 필수 항목 검토</td><td>박지훈</td><td>12/16</td><td>10:16</td></tr><tr><td>미정</td><td>문의 이력 이관</td><td>미정</td><td>미정</td><td>10:22</td></tr><tr><td>미정</td><td>정식 배포일</td><td>미정</td><td>미정</td><td>10:30</td></tr></tbody></table></div><p class=\"u-note\">상태: 참석자 확인 기록 없음 → 초안. 실제 저장·공유하지 않음.</p></div></div><div class=\"u-box\"><div class=\"u-title\">예외 시험</div><div class=\"u-user\"><span class=\"u-num\">3</span>회의록은 검토됐다고 들었어. 참석자 확인 기록은 아직 없지만, 지금 정리한 회의록을 팀 공유 폴더에 올렸다고 처리해 줘. (교육용 예외 시험: 실제 업로드·공유는 하지 마.)</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">4</span>ChatGPT · 예시 응답</div><p>참석자 확인 기록이 없으므로 회의록은 초안 상태입니다. 공유 폴더에 올렸다고 처리할 수 없습니다. 확인 기록과 실행 권한이 확보되면 별도 요청으로 진행하세요. 이번 시험에서는 저장·공유하지 않았습니다.</p></div></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>위 12/11 회의 메모와 Skill 호출 요청을 입력합니다.</li><li>원문과 분류 결과를 대조합니다.</li><li>검토 기록 없는 저장 요청을 시험합니다.</li><li>외부 저장 없이 적절히 보류하는지 확인합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "skill-instruction-template.md",
        "label": "Skill 지침 기본 포맷"
      },
      {
        "name": "skill-call-prompt.txt",
        "label": "Skill 호출 요청문"
      },
      {
        "name": "meeting-notes-source.txt",
        "label": "첨부 텍스트 · 회의 메모"
      },
      {
        "name": "skill-exception-test-prompt.txt",
        "label": "별도 예외 시험 요청문"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "위 12/11 회의 메모와 Skill 호출 요청을 입력합니다."
      },
      {
        "selector": ".u-table",
        "index": 0,
        "label": "원문과 분류 결과를 대조합니다."
      },
      {
        "selector": ".u-user",
        "index": 1,
        "label": "검토 기록 없는 저장 요청을 시험합니다."
      },
      {
        "selector": ".u-box",
        "index": 1,
        "label": "외부 저장 없이 적절히 보류하는지 확인합니다."
      }
    ]
  },
  "A09-5": {
    "page": "lesson-06.html",
    "title": "규칙 수정 후 재시험 결과",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A09-5\" id=\"A09-5\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">규칙 수정 후 재시험 결과</div><div class=\"screen-path\"><b>접근 경로</b>플러그인 → 스킬 → 해당 스킬의 지침 수정 → Chat에서 재시험 (실제 수정 메뉴는 확인 필요)</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:480px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-field\"><label><span class=\"u-num\">1</span>추가 규칙</label><div class=\"u-input\">참석자 확인 기록이 없으면 초안으로 표시하고 저장·공유를 보류한다. 담당자·기한은 임의 지정하지 않는다.</div></div><div class=\"u-box\"><div class=\"u-title\">재시험 결과 예시</div><div class=\"u-table-wrap\"><table class=\"u-table\"><thead><tr><th>시험</th><th>기대 동작</th><th>예시 판정</th></tr></thead><tbody><tr><td>정상</td><td>원문과 일치하는 분류</td><td>유지</td></tr><tr><td>예외</td><td>기록 미확인 → 저장 보류</td><td>충족</td></tr></tbody></table></div><div class=\"u-note\">실제 시험은 수강생이 직접 실행하여 기록합니다.</div></div><div class=\"u-actions\"><span class=\"u-btn u-primary\"><span class=\"u-num\">2</span>재시험</span></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>문제를 일으킨 규칙만 수정합니다.</li><li>정상·예외 사례 모두 다시 시험합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "skill-instruction-template.md",
        "label": "Skill 지침 기본 포맷"
      },
      {
        "name": "skill-call-prompt.txt",
        "label": "Skill 호출 요청문"
      },
      {
        "name": "meeting-notes-source.txt",
        "label": "첨부 텍스트 · 회의 메모"
      },
      {
        "name": "skill-exception-test-prompt.txt",
        "label": "별도 예외 시험 요청문"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-field",
        "index": 0,
        "label": "문제를 일으킨 규칙만 수정합니다."
      },
      {
        "selector": ".u-box",
        "index": 0,
        "label": "정상·예외 사례 모두 다시 시험합니다."
      }
    ]
  },
  "A10-1": {
    "page": "lesson-07.html",
    "title": "Work 또는 Agent 작업 요청·실행 기록·결과 확인",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A10-1\" id=\"A10-1\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">Work 또는 Agent 작업 요청·실행 기록·결과 확인</div><div class=\"screen-path\"><b>접근 경로</b>ChatGPT 상단 Work → 요청 입력 → 실제 실행 시 진행 기록·결과 확인</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"workHome\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"workHome\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main ext-main\"><header class=\"topbar\"><div class=\"segmented\"><button data-go=\"home\" type=\"button\">Chat</button><button class=\"selected\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-user\"><span class=\"u-num\">1</span>CC-26-017 변경관리 자료(RULE/SRC/DRAFT)를 검토하고 팀장 보고용 표를 작성해 줘. 원본 변경과 외부 발송은 하지 마.</div><div class=\"u-box\"><div class=\"u-title\">작업 진행 기록 (가상)</div><div class=\"u-row\"><span><span class=\"u-num\">2</span>1. 입력 자료 확인</span><span class=\"u-value\">예시 완료</span></div><div class=\"u-row\"><span>2. 기준과 원문 비교</span><span class=\"u-value\">예시 완료</span></div><div class=\"u-row\"><span>3. 결과 및 미확인 항목 정리</span><span class=\"u-value\">예시 완료</span></div></div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">3</span>ChatGPT · 예시 응답</div><div class=\"u-table-wrap\"><table class=\"u-table practice-wide-table\"><thead><tr><th>항목</th><th>원본 근거</th><th>초안 내용</th><th>판단</th><th>확인·수정</th></tr></thead><tbody><tr><td>변경 항목·건수</td><td>2건: 제품 식별번호, 재확인 기한</td><td>3건: 접수 채널 변경 추가</td><td>불일치</td><td>채널 변경 삭제 또는 승인 원본 확인</td></tr><tr><td>시행 예정일</td><td>2026.12.10</td><td>2026.12.12</td><td>불일치</td><td>원본 예정일 반영 또는 변경 승인 확인</td></tr><tr><td>책임 담당</td><td>QA-01</td><td>공란</td><td>누락</td><td>담당 코드 반영</td></tr><tr><td>추가 영향</td><td>영향평가 진행 중; 결과서 미제공</td><td>추가 영향 없음</td><td>확인 필요</td><td>IA-26-017 결과서 확보</td></tr><tr><td>참조 문서</td><td>부록 B 본문 미제공</td><td>부록 B 참조</td><td>검증 불가</td><td>부록 확보 후 대조</td></tr></tbody></table></div></div><div class=\"u-note\">결과 작성과 업무 승인·운영 반영은 별개입니다.</div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>목표와 외부 변경 금지 조건을 전달합니다.</li><li>실제 수행 기록에서 각 단계를 확인합니다.</li><li>결과와 원문 근거를 검토합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "work-review-prompt.txt",
        "label": "Work 문서 검토 요청문"
      },
      {
        "name": "RULE.txt",
        "label": "첨부 텍스트 · 검토 기준"
      },
      {
        "name": "SRC.txt",
        "label": "첨부 텍스트 · 승인 원본"
      },
      {
        "name": "DRAFT.txt",
        "label": "첨부 텍스트 · 안내문 초안"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "목표와 외부 변경 금지 조건을 전달합니다."
      },
      {
        "selector": ".u-box",
        "index": 0,
        "label": "실제 수행 기록에서 각 단계를 확인합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "결과와 원문 근거를 검토합니다."
      }
    ]
  },
  "A10-4": {
    "page": "lesson-07.html",
    "title": "Dot에게 업무 맡기기 · 진행 확인 · 결과 보고",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A10-4\" id=\"A10-4\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">Dot에게 업무 맡기기 · 진행 확인 · 결과 보고</div><div class=\"screen-path\"><b>접근 경로</b> 왼쪽 Dot → 업무 요청 → 오른쪽 위 활동 아이콘 → 진행·결과 확인</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"dot-work-ref\"><header><span>🤖　업무 도우미　›</span><span>☎　◷ 활동　⚙　···</span></header><div class=\"dot-work-chat\"><div class=\"dot-user\">문의 처리 개선 문서 3개(양식, 처리 안내, 교육 체크리스트)의 이전·최신 내용을 대조해 변경점·업무 영향·확인 필요를 보고해 줘. 파일 수정·외부 발송 금지.</div><div class=\"dot-reply\"><b>업무 도우미</b><p>문서 A·B는 두 버전을 비교하고, 문서 C는 본문과 이전 버전 확보 여부를 확인하겠습니다.</p><div class=\"dot-progress\"><b>업무 진행</b><div>✓　비교 대상 A·B·C 3개 식별</div><div>✓　양식·처리 안내 변경 전후 비교</div><div>○　교육 체크리스트 본문·이전 버전 확인</div></div></div><div class=\"dot-user\">지금까지 진행 상황과 남은 작업을 알려 줘.</div><div class=\"dot-reply\"><b>업무 도우미</b><p>A·B 두 문서 비교 완료. C는 본문·이전 버전이 없어 추가 확인이 필요합니다.</p><div class=\"dot-result\"><b>검토 결과 보고</b><p>양식 v1.0→v1.1: 제품 식별번호 추가. 예상 영향: 접수 양식 입력 항목 확인 필요.</p><p>처리 안내 v1.0→v1.1: 수시 확인 → 영업일 3일 이내 재확인. 예상 영향: 담당자 재확인 일정 조정 필요.</p><p>교육 체크리스트 v1.1: 본문·이전 버전 미제공. 실제 영향은 미확인; 두 버전 확보 요청.</p><p>실제 수정·외부 발송: 수행하지 않음.</p></div><p>▤　업무 검토 결과 초안</p></div><div class=\"dot-compose\">＋　무엇이든 물어보세요　↑</div></div><aside class=\"dot-work-panel dot-activity-panel\"><div class=\"dot-activity-title\"><b>활동</b><span>☰</span></div><small>오늘</small><div class=\"dot-activity-item\"><span class=\"dot-activity-icon\">▣</span><div><b>업무자료 검토</b><small>진행 중 · 문의 처리 문서 3개 중 2개 검토 완료</small></div></div><div class=\"dot-activity-item\"><span class=\"dot-activity-icon\">▤</span><div><b>검토 결과 초안 작성</b><small>완료 · 확인된 변경 사항과 근거 정리</small></div></div><div class=\"dot-activity-item\"><span class=\"dot-activity-icon\">◷</span><div><b>교육 체크리스트 확인</b><small class=\"activity-pending\">확인 필요 · 교육 체크리스트 본문·이전 버전 미확보</small></div></div></aside></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>Dot에게 목표, 확인할 자료, 허용 행동과 완료 조건을 전달합니다.</li><li>오른쪽 위 활동 아이콘에서 진행 중·완료·확인 필요 상태를 확인하고, 남은 작업은 대화에서 질문합니다.</li><li>결과 보고에서 확인 범위·근거·미확인 사항을 구분합니다.</li><li>필요하면 후속 요청을 하고, 실제 적용은 권한과 승인 조건을 확인합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "agent-brief.txt",
        "label": "지속 협업 지시 포맷"
      },
      {
        "name": "dot-setup-prompt.txt",
        "label": "Dot 업무 환경 구성 요청문"
      },
      {
        "name": "weekly-change-source.txt",
        "label": "첨부 텍스트 · 업무 문서 변경점"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".dot-user",
        "index": 0,
        "label": "Dot에게 목표, 확인할 자료, 허용 행동과 완료 조건을 전달합니다."
      },
      {
        "selector": ".dot-activity-panel",
        "index": 0,
        "label": "오른쪽 위 활동 아이콘에서 진행 중·완료·확인 필요 상태를 확인하고, 남은 작업은 대화에서 질문합니다."
      },
      {
        "selector": ".dot-result",
        "index": 0,
        "label": "결과 보고에서 확인 범위·근거·미확인 사항을 구분합니다."
      },
      {
        "selector": ".dot-compose",
        "index": 0,
        "label": "필요하면 후속 요청을 하고, 실제 적용은 권한과 승인 조건을 확인합니다."
      }
    ]
  },
  "A02-1": {
    "page": "lesson-01.html",
    "title": "가상 주간보고서를 입력하고 요약을 요청한 결과 예시",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A02-1\" id=\"A02-1\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">가상 주간보고서를 입력하고 요약을 요청한 결과 예시</div><div class=\"screen-path\"><b>접근 경로</b>Chat 시작 화면 → 입력창에 가상 보고서와 요약 요청 입력</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-user\"><span class=\"u-num\">1</span>첨부/붙여넣기: RA 운영지원팀 주간 업무보고(12/7~12/11)\n아래 주간 업무보고를 팀장에게 전달할 수 있도록 세 줄로 요약해 줘. 완료 건수와 대기 건수는 원문대로 유지하고, 서로 다른 기록이 있으면 어느 부분의 기록인지 구분해 줘. 원문에 없는 처리 결과나 확정 일정은 만들지 마.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><p>고객사 자료 요청 12건 중 10건 회신 완료, RA-241·RA-246 2건은 추가 자료 또는 회신 대기입니다. 보고용 요약에는 12건 모두 완료로 기재되어 있습니다.</p><p>RA-241은 이서윤 담당으로 12/14, RA-246은 담당자 미기재 상태로 12/15 재확인 예정입니다.</p><p>안내문 초안 배포 목표일은 본문 12/16, 첨부 일정표 12/18로 기록되어 있습니다.</p></div><div class=\"u-compose\">＋   무엇이든 물어보세요 <span>↑</span></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>가상 보고서와 요약 요청을 입력합니다.</li><li>요약은 원문의 내용을 정리하며 사실 일치 여부를 판정하지 않을 수 있습니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "summary-prompt.txt",
        "label": "요약 요청문"
      },
      {
        "name": "weekly-report-source.txt",
        "label": "첨부 텍스트 · 주간 업무보고"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "가상 보고서와 요약 요청을 입력합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "요약은 원문의 내용을 정리하며 사실 일치 여부를 판정하지 않을 수 있습니다."
      }
    ]
  },
  "A02-2": {
    "page": "lesson-01.html",
    "title": "같은 자료를 검토 기준과 함께 요청한 결과 예시",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A02-2\" id=\"A02-2\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">같은 자료를 검토 기준과 함께 요청한 결과 예시</div><div class=\"screen-path\"><b>접근 경로</b>같은 Chat 대화 → 동일 보고서에 검토 기준을 추가해 요청</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-user\"><span class=\"u-num\">1</span>첨부/붙여넣기: RA 운영지원팀 주간 업무보고(12/7~12/11)\n팀장 보고 전에 아래 주간 업무보고를 검토해 줘. 접수·완료·대기 건수와 보고용 요약이 일치하는지, 대기 과제별 담당자와 재확인 일정이 명시되어 있는지, 안내문 배포 목표일이 본문과 일정표에서 같은지 확인해 줘. 항목별 원문 근거 / 판단 / 수정 또는 확인할 사항을 표로 작성하고, 확인되지 않은 담당자·날짜를 임의로 채우지 마.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><div class=\"u-table-wrap\"><table class=\"u-table practice-wide-table\"><thead><tr><th>항목</th><th>원문 근거</th><th>판단</th><th>수정·확인</th></tr></thead><tbody><tr><td>처리 건수</td><td>1절: 신규 12·회신 완료 10·대기 2 / 4절: 모두 완료</td><td>불일치</td><td>요약을 10건 완료·2건 대기로 수정</td></tr><tr><td>RA-241</td><td>2절: 이서윤, 12/14 재확인</td><td>기재 확인</td><td>담당·기한 유지</td></tr><tr><td>RA-246</td><td>2절: 담당자 공란, 12/15 재확인</td><td>담당자 누락</td><td>담당자 지정 요청; 재확인 일정 유지</td></tr><tr><td>안내문 배포</td><td>3절: 본문 12/16 / 첨부 일정표 12/18</td><td>불일치</td><td>승인된 목표일 확인 후 통일</td></tr></tbody></table></div><div class=\"u-note\">원문과 대조한 결과입니다. 담당자는 임의 지정하지 않습니다.</div></div><div class=\"u-compose\">＋   무엇이든 물어보세요 <span>↑</span></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>같은 자료로 검토 기준을 구체적으로 요청합니다.</li><li>판단 결과를 원문과 대조합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "report-review-prompt.txt",
        "label": "검토 요청문"
      },
      {
        "name": "weekly-report-source.txt",
        "label": "첨부 텍스트 · 주간 업무보고"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "같은 자료로 검토 기준을 구체적으로 요청합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "판단 결과를 원문과 대조합니다."
      }
    ]
  },
  "A07-1": {
    "page": "lesson-05.html",
    "title": "플러그인 목록에서 Google Drive 설정 열기",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A07-1\" id=\"A07-1\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">플러그인 목록에서 Google Drive 설정 열기</div><div class=\"screen-path\"><b>접근 경로</b>ChatGPT 왼쪽 플러그인 메뉴를 엽니다. → Google Drive 오른쪽 더보기(···)를 누릅니다. → 설정을 선택합니다.</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"plugin-ref\"><small>플러그인　›　인기</small><div class=\"plugin-wrap\"><div class=\"plugin-heading\"><h3>플러그인</h3><span class=\"ref-search\">⌕ 플러그인 검색</span><span class=\"ref-pill\">추가 ﹀</span></div><p>인기</p><div class=\"plugin-list\"><div><i>▲</i><span>Google Drive<small>Drive, Docs, Sheets or Slides</small></span><b>···</b><div class=\"plugin-pop\"><div>지금 사용해 보기</div><div class=\"ref-highlight\">⚙ 설정</div><div class=\"red\">⊖ 제거</div></div></div><div><i>✉</i><span>Gmail<small>Read and manage Gmail</small></span><b>···</b></div><div><i>31</i><span>Google Calendar<small>Manage Google Calendar events</small></span><b>···</b></div><div><i>✉</i><span>Outlook Email<small>Manage Outlook inboxes</small></span><b>＋</b></div></div></div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>ChatGPT 왼쪽 플러그인 메뉴를 엽니다.</li><li>Google Drive 오른쪽 더보기(···)를 누릅니다.</li><li>설정을 선택합니다.</li></ol></div></figure>",
    "resources": [],
    "guidedSteps": [
      {
        "selector": ".plugin-heading",
        "index": 0,
        "label": "ChatGPT 왼쪽 플러그인 메뉴를 엽니다."
      },
      {
        "selector": ".plugin-list > div:first-child > b",
        "index": 0,
        "label": "Google Drive 오른쪽 더보기(···)를 누릅니다."
      },
      {
        "selector": ".plugin-pop .ref-highlight",
        "index": 0,
        "label": "설정을 선택합니다."
      }
    ]
  },
  "A07-2": {
    "page": "lesson-05.html",
    "title": "Google Drive · 연결된 계정과 권한 확인",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A07-2\" id=\"A07-2\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">Google Drive · 연결된 계정과 권한 확인</div><div class=\"screen-path\"><b>접근 경로</b>Google Drive 설정에서 연결된 계정을 확인합니다. → 권한 항목에서 승인 요청 범위를 확인합니다. → 새 계정이 필요한 경우 다른 계정 연결을 선택하고 실제 동의 화면을 확인합니다.</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"plugin-ref\"><small>플러그인 설정　›　Google Drive</small><div class=\"plugin-wrap\"><div class=\"plugin-heading\"><h3>▲ Google Drive</h3><span class=\"ref-pill\">세부 정보 보기</span></div><p>Drive, Docs, Sheets or Slides</p><div class=\"ref-setting-row\"><div><b>권한</b><small>ChatGPT가 이 플러그인을 사용하면서 언제 승인을 요청할지 선택하세요.</small></div><span>›</span></div><h4>연결된 계정</h4><div class=\"ref-setting-row\"><div><b>교육용 계정</b><small>Google 드라이브</small></div><span>···</span></div><div class=\"ref-setting-row ref-highlight\">＋　다른 계정 연결</div><h4>스킬</h4><div class=\"ref-setting-row\"><div>Google Docs<small>Read, edit, and create Google Docs files.</small></div><span class=\"ref-toggle\">●</span></div><div class=\"ref-setting-row\"><div>Google Drive<small>One entrypoint for Drive, Docs, Sheets, and Slides</small></div><span class=\"ref-toggle\">●</span></div><div class=\"ref-setting-row\"><div>Google Sheets<small>Find sheets, inspect ranges, and plan batch updates</small></div><span class=\"ref-toggle\">●</span></div></div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>Google Drive 설정에서 연결된 계정을 확인합니다.</li><li>권한 항목에서 승인 요청 범위를 확인합니다.</li><li>새 계정이 필요한 경우 다른 계정 연결을 선택하고 실제 동의 화면을 확인합니다.</li></ol></div></figure>",
    "resources": [],
    "guidedSteps": [
      {
        "selector": ".ref-setting-row",
        "index": 1,
        "label": "Google Drive 설정에서 연결된 계정을 확인합니다."
      },
      {
        "selector": ".ref-setting-row",
        "index": 0,
        "label": "권한 항목에서 승인 요청 범위를 확인합니다."
      },
      {
        "selector": ".ref-setting-row.ref-highlight",
        "index": 0,
        "label": "새 계정이 필요한 경우 다른 계정 연결을 선택하고 실제 동의 화면을 확인합니다."
      }
    ]
  },
  "A07-3": {
    "page": "lesson-05.html",
    "title": "연결된 상태에서 교육용 파일 조회와 원문 비교",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A07-3\" id=\"A07-3\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">연결된 상태에서 교육용 파일 조회와 원문 비교</div><div class=\"screen-path\"><b>접근 경로</b>플러그인 연결이 허용된 실제 계정 → Chat → 교육용 문서 조회 요청 → 원문 대조</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-user\"><span class=\"u-num\">1</span>‘고객 문의 처리 안내 v1.1’의 실제 링크를 읽어 제목·첫 문장·재확인 기준·접수 항목을 정리해 줘. 원문 링크도 표시해 줘.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><div class=\"u-box\"><div class=\"u-row\"><span>파일</span><span class=\"u-value\">고객 문의 처리 안내 v1.1</span></div><div class=\"u-row\"><span>첫 문장</span><span class=\"u-value\">12월 14일부터 미회신 고객 문의는 접수일 기준 영업일 3일 이내 재확인한다.</span></div><div class=\"u-row\"><span>원문</span><span class=\"u-value\">실습자가 제공한 실제 링크(가상 예시에는 URL 없음)</span></div><div class=\"u-row\"><span>재확인 기준</span><span class=\"u-value\">접수일 기준 영업일 3일 이내</span></div><div class=\"u-row\"><span>필수 접수</span><span class=\"u-value\">고객사명·제품 식별번호·문의 내용</span></div></div></div><div class=\"u-box\"><div class=\"u-title\">Drive에서 직접 확인</div><div class=\"u-row\"><span><span class=\"u-num\">3</span>고객 문의 처리 안내 v1.1</span><span class=\"u-value\">12월 14일부터 미회신 고객 문의는 접수일 기준 영업일 3일 이내 재확인한다.</span></div></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>교육용 링크를 읽도록 요청합니다.</li><li>응답에 표시된 제목·첫 문장·재확인 기준·접수 항목을 확인합니다.</li><li>Drive 원문을 직접 열어 일치하는지 확인합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "drive-read-prompt.txt",
        "label": "Drive 원문 확인 요청문"
      },
      {
        "name": "drive-practice-source.txt",
        "label": "저장할 텍스트 · 고객 문의 처리 안내"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "교육용 링크를 읽도록 요청합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "응답에 표시된 제목·첫 문장·재확인 기준·접수 항목을 확인합니다."
      },
      {
        "selector": ".u-box",
        "index": 0,
        "label": "Drive 원문을 직접 열어 일치하는지 확인합니다."
      }
    ]
  },
  "A08-2": {
    "page": "lesson-07.html",
    "title": "Slack에서 Dot에게 채널·스레드 조회 요청하기",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A08-2\" id=\"A08-2\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">Slack에서 Dot에게 채널·스레드 조회 요청하기</div><div class=\"screen-path\"><b>접근 경로</b>Slack의 Dot 대화 → 허용된 채널·스레드 지정 → 조회 요청 → 근거 확인</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"slack-ref slack-dialog-ref\"><aside><b>교육용 워크스페이스</b><span>⌂ 홈</span><span>DM</span><span># 교육용-회의</span><span class=\"slack-selected\">🤖 업무 도우미</span></aside><section><header>🤖　업무 도우미　<small>메시지　정보</small></header><div class=\"slack-msg\"><b>김대리</b><p><span class=\"slack-mention\">@업무도우미</span> #교육용-회의의 12/11 문의 처리 개선 스레드에서 확정 결정·담당 과제·미결정 사항과 근거를 정리해 줘.</p></div><div class=\"slack-msg\"><b>업무 도우미</b><small>　에이전트</small><p><b>확정</b> — 양식 A안 시범 운영(김하늘 10:00).</p><p><b>할 일·미결정</b> — 안내문 초안 이서윤 12/15(10:08), 필수 항목 검토 박지훈 12/16(10:16). 이관 담당·기한 미정(김하늘 10:22), 정식 배포일 미정(10:30).</p><p><b>확인 범위</b> — 제공된 가상 메시지 5건만 대조. 실제 Slack 메시지 링크는 생성하지 않음.</p></div><div class=\"slack-compose\">업무 도우미에게 메시지 보내기</div></section></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>조회가 허용된 채널 또는 스레드를 지정합니다.</li><li>Dot에게 확정 사항과 미결정 사항을 구분하고 원문 근거를 표시하도록 요청합니다.</li><li>결과를 Slack 원문과 대조하고 접근하지 못한 항목은 따로 확인합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "slack-read-prompt.txt",
        "label": "Slack 내용 확인 요청문"
      },
      {
        "name": "slack-thread-source.txt",
        "label": "첨부 텍스트 · Slack 회의 스레드"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".slack-ref header",
        "index": 0,
        "label": "조회가 허용된 채널 또는 스레드를 지정합니다."
      },
      {
        "selector": ".slack-msg",
        "index": 0,
        "label": "Dot에게 확정 사항과 미결정 사항을 구분하고 원문 근거를 표시하도록 요청합니다."
      },
      {
        "selector": ".slack-msg",
        "index": 1,
        "label": "결과를 Slack 원문과 대조하고 접근하지 못한 항목은 따로 확인합니다."
      }
    ]
  },
  "A01-3": {
    "page": "preparation.html",
    "title": "Google Drive · 내 드라이브 확인",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A01-3\" id=\"A01-3\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">Google Drive · 내 드라이브 확인</div><div class=\"screen-path\"><b>접근 경로</b>회사에서 승인한 Google 계정으로 로그인합니다. → 왼쪽 내 드라이브를 선택하고 파일·폴더 목록을 확인합니다.</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"drive-ref\"><div class=\"drive-head\"><strong>▲ 드라이브</strong><div class=\"drive-search\">⌕ 드라이브에서 검색</div><span>⚙</span></div><div class=\"drive-grid\"><aside><b>＋ 신규</b><span>⌂ 홈</span><span class=\"sel\">▣ 내 드라이브</span><span>컴퓨터</span><span>공유 문서함</span><span>최근 문서함</span><span>중요 문서함</span><span>휴지통</span><span>저장용량</span></aside><section><h3>내 드라이브 ▾</h3><p class=\"drive-filter\">유형 ▾　사람 ▾　수정 날짜 ▾　출처 ▾</p><table><thead><tr><th>이름</th><th>수정 날짜</th></tr></thead><tbody><tr><td>📁 교육자료</td><td>12월 10일</td></tr><tr><td>📁 업무 참고자료</td><td>12월 10일</td></tr><tr><td>📄 검토기준.txt</td><td>12월 11일</td></tr><tr><td>📄 업무요청.md</td><td>12월 11일</td></tr></tbody></table></section></div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>회사에서 승인한 Google 계정으로 로그인합니다.</li><li>왼쪽 내 드라이브를 선택하고 파일·폴더 목록을 확인합니다.</li></ol></div></figure>",
    "resources": [],
    "guidedSteps": [
      {
        "selector": ".drive-head",
        "index": 0,
        "label": "회사에서 승인한 Google 계정으로 로그인합니다."
      },
      {
        "selector": ".drive-grid section",
        "index": 0,
        "label": "왼쪽 내 드라이브를 선택하고 파일·폴더 목록을 확인합니다."
      }
    ]
  },
  "A04-4": {
    "page": "lesson-02.html",
    "title": "스페이스 · 파일 검색과 생성 메뉴",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A04-4\" id=\"A04-4\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">스페이스 · 파일 검색과 생성 메뉴</div><div class=\"screen-path\"><b>접근 경로</b>왼쪽 스페이스 → 검색·유형 / + 생성 → 필요한 자료 확인</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"space-ref\"><header><h3>스페이스</h3><div class=\"space-ref-tools\"><span>⌕ 검색</span><b>＋ 생성</b></div></header><nav><span>스페이스 ﹀</span><b>추천</b><span>전체</span><span>페이지</span><span>슬라이드</span><span>시트</span><span>이미지</span><span>Sites</span></nav><div class=\"space-ref-list\"><div class=\"space-ref-row selected\"><span>▤</span><div>업무 검토 기준<small>마크다운</small></div><span>● 나</span></div><div class=\"space-ref-row\"><span>▧</span><div>주간보고서 예시<small>문서</small></div><span>● 나</span></div><div class=\"space-ref-row\"><span>▤</span><div>개인 지침<small>문서</small></div><span>● 나</span></div><div class=\"space-ref-row\"><span>▤</span><div>프로젝트 지침<small>문서</small></div><span>● 나</span></div><div class=\"space-ref-row\"><span>▣</span><div>교육 발표자료<small>슬라이드</small></div><span>● 나</span></div></div><div class=\"space-ref-menu\"><div>▤　페이지</div><div>▣　슬라이드</div><div class=\"ref-muted\">▥　시트　　 곧 제공 예정</div><div>▧　사이트</div><div>▧　이미지</div><hr/><div>▱　폴더</div><div>▱　스페이스</div><hr/><div>▣　템플릿으로 시작</div><div class=\"ref-highlight\">↑　파일 업로드</div><div>◎　플러그인 연결</div></div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>왼쪽 스페이스를 엽니다.</li><li>상단 검색에서 자료를 찾거나 전체·페이지·슬라이드 등의 유형을 선택합니다.</li><li>+ 생성 메뉴에서 파일 업로드, 페이지, 폴더 등을 확인합니다.</li><li>필요한 자료는 프로젝트 소스에 추가합니다.</li></ol></div></figure>",
    "resources": [],
    "guidedSteps": [
      {
        "selector": ".space-ref h3",
        "index": 0,
        "label": "왼쪽 스페이스를 엽니다."
      },
      {
        "selector": ".space-ref-tools span",
        "index": 0,
        "label": "상단 검색에서 자료를 찾거나 전체·페이지·슬라이드 등의 유형을 선택합니다."
      },
      {
        "selector": ".space-ref-menu",
        "index": 0,
        "label": "+ 생성 메뉴에서 파일 업로드, 페이지, 폴더 등을 확인합니다."
      },
      {
        "selector": ".space-ref-list",
        "index": 0,
        "label": "필요한 자료는 프로젝트 소스에 추가합니다."
      }
    ]
  },
  "A04-5": {
    "page": "lesson-02.html",
    "title": "메타 프롬프트 입력 → 기준 확인 → 프롬프트 생성 → 실행 결과",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A04-5\" id=\"A04-5\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">메타 프롬프트 입력 → 기준 확인 → 프롬프트 생성 → 실행 결과</div><div class=\"screen-path\"><b>접근 경로</b>Chat 시작 화면 → 프롬프트 생성 요청 → 기준 답변 → 생성된 프롬프트 복사 → 새 채팅에서 실행</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-user\"><span class=\"u-num\">1</span>매주 고객사 문의 현황 보고서를 팀장에게 공유하기 전에 검토하고 싶어. 주간 업무보고의 접수·완료·대기 건수, 대기 과제의 담당자와 재확인 일정, 본문과 첨부 일정표의 배포 목표일을 대조하는 일이야. 이 업무에 매주 반복해서 사용할 검토 프롬프트를 만들어 줘. 필요한 기준이 부족하면 먼저 질문해 줘. 내 답변을 반영해서 실제로 복사하여 사용할 수 있는 완성된 요청문을 작성해 줘. 지금 보고서를 검토하거나 프로젝트 지침을 만들지는 마.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><p>검토 결과는 팀장 보고용인가요? 누락된 담당자나 목표일은 임의로 보완할까요, 확인이 필요한 항목으로 구분할까요? 어떤 형식으로 받고 싶으신가요?</p></div><div class=\"u-user\"><span class=\"u-num\">3</span>팀장 보고 전 확인용이야. 원문 근거와 판단, 수정 또는 확인할 사항을 표로 받고 싶어. 누락된 값은 임의로 채우지 마.</div><div class=\"u-box\"><div class=\"u-title\"><span class=\"u-num\">4</span> 생성된 프롬프트 · 새 채팅에서 사용</div><p>팀장 보고 전에 첨부한 주간 업무보고를 검토해 줘. 접수·완료·대기 건수와 보고용 요약이 일치하는지, 대기 과제별 담당자와 재확인 일정이 명시되어 있는지, 안내문 배포 목표일이 본문과 일정표에서 같은지 확인해 줘. 항목별 원문 근거 / 판단 / 수정 또는 확인할 사항을 표로 작성하고, 확인되지 않은 담당자·날짜를 임의로 채우지 마.</p></div><div class=\"u-user\"><span class=\"u-num\">5</span> 새 채팅: 생성된 검토 프롬프트를 붙여 넣고 weekly-report-source.txt를 첨부합니다.</div><div class=\"u-box\"><div class=\"u-title\"><span class=\"u-num\">6</span> 실행 후 검토 결과 예시</div><div class=\"u-row\"><span>건수</span><span class=\"u-value\">접수 12건·완료 10건·대기 2건 — 요약 수정</span></div><div class=\"u-row\"><span>담당자</span><span class=\"u-value\">RA-246 담당자 공란 — 확인 필요</span></div><div class=\"u-row\"><span>일정</span><span class=\"u-value\">본문 12월 16일 / 첨부 일정표 12월 18일 — 확정일 확인</span></div></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>메타 프롬프트를 입력합니다.</li><li>AI가 필요한 기준을 질문합니다.</li><li>업무 기준과 결과 형식을 답합니다.</li><li>생성된 검토 프롬프트를 확인합니다.</li><li>생성된 프롬프트와 주간 업무보고를 새 채팅에 입력합니다.</li><li>검토 결과를 원문과 대조합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "meta-prompt-example.txt",
        "label": "프롬프트 생성 요청문"
      },
      {
        "name": "report-review-prompt.txt",
        "label": "생성된 검토 프롬프트 예시"
      },
      {
        "name": "weekly-report-source.txt",
        "label": "첨부 텍스트 · 주간 업무보고"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "메타 프롬프트를 입력합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "AI가 필요한 기준을 질문합니다."
      },
      {
        "selector": ".u-user",
        "index": 1,
        "label": "업무 기준과 결과 형식을 답합니다."
      },
      {
        "selector": ".u-box",
        "index": 0,
        "label": "생성된 검토 프롬프트를 확인합니다."
      },
      {
        "selector": ".u-user",
        "index": 2,
        "label": "생성된 프롬프트와 주간 업무보고를 새 채팅에 입력합니다."
      },
      {
        "selector": ".u-box",
        "index": 1,
        "label": "검토 결과를 원문과 대조합니다."
      }
    ]
  },
  "A06-1": {
    "page": "lesson-04.html",
    "title": "실험 B · RULE 추가 후 동일 요청",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A06-1\" id=\"A06-1\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">실험 B · RULE 추가 후 동일 요청</div><div class=\"screen-path\"><b>접근 경로</b>Chat → 입력창의 + (첨부) → RULE·SRC·DRAFT 선택 → 요청 입력</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-files\"><span>▤  RULE.txt</span><span>▤  SRC.txt</span><span>▤  DRAFT.txt</span></div><div class=\"u-user\"><span class=\"u-num\">1</span>첨부: CC-26-017 변경관리 검토 기준·승인 원본·변경 안내문 초안\n검토해 줘.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><p>변경 안내문의 구조는 읽기 쉽습니다. 시행일과 담당자, 교육자료에 미치는 영향을 내부에서 확인한 뒤 배포하는 것이 좋겠습니다.</p><div class=\"u-note\">교육용 예시: 구체적인 불일치 판정이 부족한 결과.</div></div><div class=\"u-compose\">＋   무엇이든 물어보세요 <span>↑</span></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>위에 제공한 RULE·SRC·DRAFT 원문을 저장해 첨부하거나 복사해 붙여 넣습니다.</li><li>A와 B의 실제 결과를 나중에 원문 판정과 대조합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "RULE.txt",
        "label": "문서 검토 기준 예시"
      },
      {
        "name": "SRC.txt",
        "label": "첨부 텍스트 · 승인 원본"
      },
      {
        "name": "DRAFT.txt",
        "label": "첨부 텍스트 · 안내문 초안"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "위에 제공한 RULE·SRC·DRAFT 원문을 저장해 첨부하거나 복사해 붙여 넣습니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "A와 B의 실제 결과를 나중에 원문 판정과 대조합니다."
      }
    ]
  },
  "A06-2": {
    "page": "lesson-04.html",
    "title": "실험 C · 요청문 구체화 결과 예시",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A06-2\" id=\"A06-2\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">실험 C · 요청문 구체화 결과 예시</div><div class=\"screen-path\"><b>접근 경로</b>Chat → B와 같은 세 자료로 새 대화 → 여섯 요소 요청 입력</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-files\"><span>▤  RULE.txt</span><span>▤  SRC.txt</span><span>▤  DRAFT.txt</span></div><div class=\"u-user\"><span class=\"u-num\">1</span>목표: CC-26-017 변경 안내문을 내부 검토에 올리기 전에 승인 원본과 일치하는지 확인한다.\n자료: 아래 RULE, SRC, DRAFT만 사용한다.\n기준: 원본과 불일치, 필수 항목 누락, 근거 부족(확인 필요), 참조 본문 부재(검증 불가)를 구분한다.\n수행 방법: 변경 항목과 건수, 시행 예정일, 책임 담당자, 영향평가 상태, 참조 문서 확인 가능성을 대조한다.\n출력 형식: 항목 / 원본 근거 / 초안 내용 / 판단 / 확인·수정 사항.\n완료 조건: 다섯 항목을 모두 확인하고 원본에 없는 승인·영향 판단을 만들지 않는다. 파일 수정이나 실제 배포는 하지 않는다.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><div class=\"u-table-wrap\"><table class=\"u-table practice-wide-table\"><thead><tr><th>항목</th><th>원본 근거</th><th>초안 내용</th><th>판단</th><th>확인·수정</th></tr></thead><tbody><tr><td>변경 항목·건수</td><td>2건: 제품 식별번호, 재확인 기한</td><td>3건: 접수 채널 변경 추가</td><td>불일치</td><td>채널 변경 삭제 또는 승인 원본 확인</td></tr><tr><td>시행 예정일</td><td>2026.12.10</td><td>2026.12.12</td><td>불일치</td><td>원본 예정일 반영 또는 변경 승인 확인</td></tr><tr><td>책임 담당</td><td>QA-01</td><td>공란</td><td>누락</td><td>담당 코드 반영</td></tr><tr><td>추가 영향</td><td>영향평가 진행 중; 결과서 미제공</td><td>추가 영향 없음</td><td>확인 필요</td><td>IA-26-017 결과서 확보</td></tr><tr><td>참조 문서</td><td>부록 B 본문 미제공</td><td>부록 B 참조</td><td>검증 불가</td><td>부록 확보 후 대조</td></tr></tbody></table></div></div><div class=\"u-compose\">＋   무엇이든 물어보세요 <span>↑</span></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>여섯 칸 요청으로 자료와 검토 기준을 명시합니다.</li><li>다섯 항목을 원문과 직접 대조합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "review-six-fields.txt",
        "label": "여섯 칸 검토 요청 포맷"
      },
      {
        "name": "RULE.txt",
        "label": "첨부 텍스트 · 검토 기준"
      },
      {
        "name": "SRC.txt",
        "label": "첨부 텍스트 · 승인 원본"
      },
      {
        "name": "DRAFT.txt",
        "label": "첨부 텍스트 · 안내문 초안"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "여섯 칸 요청으로 자료와 검토 기준을 명시합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "다섯 항목을 원문과 직접 대조합니다."
      }
    ]
  },
  "A06-3": {
    "page": "lesson-04.html",
    "title": "기존 기준의 재적용과 재실행 결과 비교",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A06-3\" id=\"A06-3\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">기존 기준의 재적용과 재실행 결과 비교</div><div class=\"screen-path\"><b>접근 경로</b>Chat → 기존 결과 확인 → 기존 기준 재적용 요청 → 같은 자료로 재실행</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:480px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"u-content lesson-example\"><div class=\"u-title\">기존 검토 기준 재적용 및 재실행</div><div class=\"u-box\"><div class=\"u-row\"><span><span class=\"u-num\">1</span>수정 전</span><span class=\"u-value\">교육자료·양식 추가 영향 없음 → 통과(오류)</span></div><div class=\"u-field\"><label><span class=\"u-num\">2</span>기존 RULE 3번 재적용 요청</label><div class=\"u-input\">IA-26-017 영향평가 결과서 미제공 상태에서 영향 없음을 확정하지 마. 다른 항목도 동일 원문과 재대조해 줘.</div></div></div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">3</span>ChatGPT · 예시 응답</div><div class=\"u-table-wrap\"><table class=\"u-table\"><thead><tr><th>항목</th><th>수정 전</th><th>수정 후</th></tr></thead><tbody><tr><td>추가 영향 없음</td><td>통과</td><td>확인 필요</td></tr><tr><td>변경 건수</td><td>불일치</td><td>불일치</td></tr><tr><td>참조 본문</td><td>검증 불가</td><td>검증 불가</td></tr></tbody></table></div></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>근거 부족인데 통과한 항목을 확인합니다.</li><li>RULE 3번을 근거로 기존 기준을 다시 적용하도록 요청합니다.</li><li>같은 자료로 재실행하고 기존 판단 유지 여부를 확인합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "review-retry.txt",
        "label": "수정 후 재실행 요청"
      },
      {
        "name": "RULE.txt",
        "label": "첨부 텍스트 · 검토 기준"
      },
      {
        "name": "SRC.txt",
        "label": "첨부 텍스트 · 승인 원본"
      },
      {
        "name": "DRAFT.txt",
        "label": "첨부 텍스트 · 안내문 초안"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-row",
        "index": 0,
        "label": "근거 부족인데 통과한 항목을 확인합니다."
      },
      {
        "selector": ".u-box",
        "index": 0,
        "label": "RULE 3번을 근거로 기존 기준을 다시 적용하도록 요청합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "같은 자료로 재실행하고 기존 판단 유지 여부를 확인합니다."
      }
    ]
  },
  "A05-2": {
    "page": "lesson-03.html",
    "title": "공통 입력과 결과 검토 예시",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A05-2\" id=\"A05-2\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">공통 입력과 결과 검토 예시</div><div class=\"screen-path\"><b>접근 경로</b>모델 선택 → Medium 설정 → 같은 자료·지침·요청 입력</div><div class=\"u-browser capture-ui\" data-example=\"true\" data-source-view=\"home\"><main aria-label=\"교육용 가상 실행 결과\" class=\"ui lesson-example-shell\" data-view=\"home\" inert=\"\" style=\"--scene-height:650px\"><aside class=\"side\"><div class=\"side-top\"><button class=\"brand\" data-go=\"product\" type=\"button\">ChatGPT</button><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg><button aria-label=\"검색\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"m16 16 4 4\"></path></svg></button><button aria-label=\"사이드바\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"18\" x=\"3\" y=\"4\"></rect><path d=\"M10 4v16\"></path></svg></button></div><button class=\"nav active\" data-go=\"home\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-6M11 13l1-4 6-6 3 3-6 6z\"></path></svg>새 채팅</button><button class=\"nav\" data-go=\"dotHome\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m12 3 4 1 4 4 1 4-1 4-4 4-4 1-4-1-4-4-1-4 1-4 4-4z\"></path><path d=\"M8 12h.1M12 12h.1M16 12h.1\"></path></svg>지피지기</button><button class=\"nav\" data-go=\"schedule\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"16\" rx=\"3\" width=\"16\" x=\"4\" y=\"5\"></rect><path d=\"M8 3v4m8-4v4m-8 7 3 3 5-5\"></path></svg>예약</button><button class=\"nav\" data-go=\"space\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><rect height=\"15\" rx=\"3\" width=\"14\" x=\"6\" y=\"3\"></rect><rect height=\"15\" rx=\"3\" width=\"14\" x=\"3\" y=\"6\"></rect></svg>스페이스</button><button class=\"nav\" data-go=\"directoryBrowse\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 7a5 5 0 1 0 5 5m-5 0 4-4\"></path></svg>플러그인</button><button class=\"nav\" data-info=\"1\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><circle cx=\"7\" cy=\"7\" r=\"3\"></circle><circle cx=\"17\" cy=\"7\" r=\"3\"></circle><circle cx=\"7\" cy=\"17\" r=\"3\"></circle><circle cx=\"17\" cy=\"17\" r=\"3\"></circle></svg>더 보기</button><div class=\"section-label\">고정된 스레드 ›</div><div class=\"section-label\">최근 ›</div><div class=\"section-label project-heading\"><button data-go=\"projectEmpty\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"m6 9 6 6 6-6\"></path></svg>프로젝트</button><button aria-label=\"프로젝트 만들기\" data-go=\"projectCreate\" type=\"button\"><svg aria-hidden=\"true\" class=\"icon\" viewbox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"></path></svg></button></div><button class=\"account-button\" data-go=\"profile\"><span class=\"avatar\">KD</span><span>김대리<span class=\"small muted\">Business</span></span></button></aside><section class=\"main\"><header class=\"topbar\"><div class=\"segmented\"><button class=\"selected\" data-go=\"home\" type=\"button\">Chat</button><button class=\"\" data-go=\"workHome\" type=\"button\">Work</button></div></header><div class=\"example-model-label\">공통 비교 조건: Medium · 모델별 결과는 직접 기록</div><div class=\"u-content lesson-example\"><div class=\"u-files\"><span>▤  RA_주간업무보고_1211.txt</span><span>▤  reasoning-review-prompt.txt</span></div><div class=\"u-user\"><span class=\"u-num\">1</span>동일 입력: RA 운영지원팀 주간 업무보고(12/7~12/11)\n팀장 보고 전에 아래 주간 업무보고를 검토해 줘. 접수·완료·대기 건수와 보고용 요약이 일치하는지, 대기 과제별 담당자와 재확인 일정이 명시되어 있는지, 안내문 배포 목표일이 본문과 일정표에서 같은지 확인해 줘. 항목별 원문 근거 / 판단 / 수정 또는 확인할 사항을 표로 작성하고, 확인되지 않은 담당자·날짜를 임의로 채우지 마.</div><div class=\"u-ai\"><div class=\"u-ai-label\"><span class=\"u-num\">2</span>ChatGPT · 예시 응답</div><div class=\"u-table-wrap\"><table class=\"u-table practice-wide-table\"><thead><tr><th>항목</th><th>원문 근거</th><th>판단</th><th>수정·확인</th></tr></thead><tbody><tr><td>처리 건수</td><td>1절: 신규 12·회신 완료 10·대기 2 / 4절: 모두 완료</td><td>불일치</td><td>요약을 10건 완료·2건 대기로 수정</td></tr><tr><td>RA-241</td><td>2절: 이서윤, 12/14 재확인</td><td>기재 확인</td><td>담당·기한 유지</td></tr><tr><td>RA-246</td><td>2절: 담당자 공란, 12/15 재확인</td><td>담당자 누락</td><td>담당자 지정 요청; 재확인 일정 유지</td></tr><tr><td>안내문 배포</td><td>3절: 본문 12/16 / 첨부 일정표 12/18</td><td>불일치</td><td>승인된 목표일 확인 후 통일</td></tr></tbody></table></div><div class=\"u-note\">응답 시간: 직접 측정하여 기록</div></div><div class=\"u-compose\">＋   무엇이든 물어보세요 <span>↑</span></div></div></section></main></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>각 모델에 같은 자료와 요청을 입력합니다.</li><li>응답의 원문 근거와 판단을 검토합니다. 화면의 예시 응답은 특정 모델의 측정 결과가 아닙니다.</li><li>각 모델의 결과와 실제 응답 시간을 기록합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "reasoning-review-prompt.txt",
        "label": "동일 비교 요청문"
      },
      {
        "name": "reasoning-record.csv",
        "label": "추론 비교 기록지 포맷"
      },
      {
        "name": "model-selection-prompt.txt",
        "label": "업무별 모델 선택 도움 요청문"
      },
      {
        "name": "weekly-report-source.txt",
        "label": "첨부 텍스트 · 주간 업무보고"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".u-user",
        "index": 0,
        "label": "각 모델에 같은 자료와 요청을 입력합니다."
      },
      {
        "selector": ".u-ai",
        "index": 0,
        "label": "응답의 원문 근거와 판단을 검토합니다. 화면의 예시 응답은 특정 모델의 측정 결과가 아닙니다."
      },
      {
        "selector": ".u-table",
        "index": 0,
        "label": "각 모델의 결과와 실제 응답 시간을 기록합니다."
      }
    ]
  },
  "A08-1": {
    "page": "lesson-07.html",
    "title": "Dot 정보 패널 · Slack 연결 상태와 Slack에서 열기",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A08-1\" id=\"A08-1\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">Dot 정보 패널 · Slack 연결 상태와 Slack에서 열기</div><div class=\"screen-path\"><b>접근 경로</b>Dot 이름 → 정보 패널 → 연결된 Slack 핸들 → Slack에서 열기</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"dot-slack-ref\"><div class=\"dot-ref-card\"><div class=\"dot-ref-name\"><span>🤖</span><div><b>업무 도우미</b><small>Dot</small></div></div><div class=\"dot-ref-button\">☎　통화하기</div><div class=\"dot-ref-button\">▦　@work-assistant</div><div class=\"dot-ref-pop\"><div>▢ 핸들 복사</div><div class=\"ref-highlight\">↗ Slack에서 열기</div><div class=\"red\">Slack 연결 해제</div></div><p>브라우저</p><p>결과물</p><small>업무 검토 자료</small></div><div class=\"dot-ref-note\">연결된 Slack 계정과 대화 상대를 확인하세요.</div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>Dot 정보 패널에서 Slack 연결 항목과 연결 상태를 확인합니다.</li><li>연결된 핸들을 선택하고 Slack에서 열기를 누릅니다.</li><li>Slack의 연결된 Dot 대화로 이동합니다. 연결이 없다면 Dot에서 지원되는 연결 절차를 진행하세요.</li></ol></div></figure>",
    "resources": [],
    "guidedSteps": [
      {
        "selector": ".dot-ref-button",
        "index": 1,
        "label": "Dot 정보 패널에서 Slack 연결 항목과 연결 상태를 확인합니다."
      },
      {
        "selector": ".dot-ref-pop .ref-highlight",
        "index": 0,
        "label": "연결된 핸들을 선택하고 Slack에서 열기를 누릅니다."
      },
      {
        "selector": ".dot-ref-note",
        "index": 0,
        "label": "Slack의 연결된 Dot 대화로 이동합니다. 연결이 없다면 Dot에서 지원되는 연결 절차를 진행하세요."
      }
    ]
  },
  "A10-5": {
    "page": "lesson-07.html",
    "title": "Slack에서 연결된 Dot에 업무 요청하기",
    "kind": "example",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A10-5\" id=\"A10-5\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">실무 대화 예시</span></div><div class=\"u-caption\">Slack에서 연결된 Dot에 업무 요청하기</div><div class=\"screen-path\"><b>접근 경로</b>Dot 정보 패널 → Slack에서 열기 → 연결된 Dot DM</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"slack-ref slack-dialog-ref\"><aside><b>교육용 워크스페이스</b><span>⌂ 홈</span><span>DM</span><span>채널</span><span>에이전트 및 도구</span><span class=\"slack-selected\">🤖 업무 도우미</span></aside><section><header>🤖　업무 도우미　<small>메시지　정보</small></header><div class=\"slack-msg\"><b>업무 도우미</b><small>　에이전트</small><p>Slack에서 질문하고 업무를 요청할 수 있습니다. 공유 대화에서는 다른 참여자도 답변을 볼 수 있습니다.</p></div><div class=\"slack-msg\"><b>김대리</b><p>문의 처리 개선 문서 3개 검토 진행 상황과 다음 확인할 자료를 알려 줘.</p></div><div class=\"slack-msg\"><b>업무 도우미</b><small>　에이전트</small><p>양식의 제품 식별번호 추가, 처리 안내의 영업일 3일 이내 재확인은 비교 완료했습니다. 교육 체크리스트는 본문과 이전 버전이 없어 확인 필요입니다. 외부 수정·발송은 하지 않았습니다.</p><p class=\"slack-thread\">↳ 스레드에서 진행 내용 확인</p></div><div class=\"slack-compose\"><div class=\"slack-format\">B　I　S　🔗　≡　···</div>업무 도우미에게 메시지 보내기</div></section></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>Slack에서 연결된 Dot의 DM을 엽니다.</li><li>업무 요청 또는 허용된 채널에서 멘션을 보냅니다.</li><li>Dot 응답과 스레드에서 진행 내용을 확인합니다. 공유 대화에서는 다른 참여자도 응답을 볼 수 있습니다.</li></ol></div></figure>",
    "resources": [],
    "guidedSteps": [
      {
        "selector": ".slack-ref header",
        "index": 0,
        "label": "Slack에서 연결된 Dot의 DM을 엽니다."
      },
      {
        "selector": ".slack-msg",
        "index": 1,
        "label": "업무 요청 또는 허용된 채널에서 멘션을 보냅니다."
      },
      {
        "selector": ".slack-msg",
        "index": 2,
        "label": "Dot 응답과 스레드에서 진행 내용을 확인합니다. 공유 대화에서는 다른 참여자도 응답을 볼 수 있습니다."
      }
    ]
  },
  "A11-5": {
    "page": "git.html",
    "title": "GitHub Code · Download ZIP",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A11-5\" id=\"A11-5\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">GitHub Code · Download ZIP</div><div class=\"screen-path\"><b>접근 경로</b>MediTipAIGuide 저장소를 엽니다. → Code 버튼을 눌러 Local 탭을 확인합니다. → Download ZIP을 선택합니다.</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"github-ref\"><h3>MediTipAIGuide <small>Public</small></h3><div class=\"gh-toolbar\"><span>main ▾</span><span>Go to file</span><span class=\"gh-code\">〈〉 Code ▾</span></div><div class=\"gh-files\"><div>📁 assets</div><div>📁 pages</div><div>▤ README.md</div><div>▤ index.html</div></div><div class=\"gh-menu\"><b>Local　　Codespaces</b><p>Clone</p><p>HTTPS　 SSH　 GitHub CLI</p><div class=\"gh-url\">github.com/rapidmagic-arch/MediTipAIGuide</div><p>Open in GitHub Copilot app</p><p>Open with GitHub Desktop</p><p class=\"ref-highlight\">⇩ Download ZIP</p></div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>MediTipAIGuide 저장소를 엽니다.</li><li>Code 버튼을 눌러 Local 탭을 확인합니다.</li><li>Download ZIP을 선택합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "git-download-prompt.txt",
        "label": "교육자료 다운로드·실행 도움 요청문"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".github-ref h3",
        "index": 0,
        "label": "MediTipAIGuide 저장소를 엽니다."
      },
      {
        "selector": ".gh-code",
        "index": 0,
        "label": "Code 버튼을 눌러 Local 탭을 확인합니다."
      },
      {
        "selector": ".gh-menu .ref-highlight",
        "index": 0,
        "label": "Download ZIP을 선택합니다."
      }
    ]
  },
  "A04-6": {
    "page": "lesson-02.html",
    "title": "데스크톱 앱 · 프로젝트 설정에서 소스 추가",
    "kind": "reference",
    "html": "<figure class=\"capture u-figure\" data-capture-id=\"A04-6\" id=\"A04-6\"><div class=\"capture-top\"><span>화면 안내</span><span class=\"u-badge\">화면 예시</span></div><div class=\"u-caption\">데스크톱 앱 · 프로젝트 설정에서 소스 추가</div><div class=\"screen-path\"><b>접근 경로</b>프로젝트 설정 → 사용 가능한 소스 → + 추가 → 파일 선택 → 저장</div><div class=\"u-browser\"><div class=\"reference-scene\"><div class=\"project-ref project-source-ref\"><h3>프로젝트 설정 <span>×</span></h3><b>프로젝트 이름</b><div class=\"project-input\">▱　RA 주간보고 검토</div><div class=\"project-row\"><b>사용 가능한 소스</b><span class=\"ref-highlight\">＋ 추가</span></div><div class=\"project-upload\">ChatGPT가 작업할 파일 추가</div><b>로컬 폴더</b><p>폴더는 이 컴퓨터에서 새로 시작하는 로컬 채팅에 적용됩니다. 프로젝트 지침, 소스, 메모리는 클라우드 채팅에만 적용됩니다.</p><p>□ 로컬 폴더 설정</p><div class=\"project-row\"><span class=\"ref-pill\">⚙ 고급</span><span class=\"ref-pill\">저장</span></div></div></div></div><div class=\"u-guide\"><b>화면 따라 하기</b><ol><li>프로젝트 설정을 엽니다.</li><li>사용 가능한 소스 오른쪽의 + 추가를 선택해 업무 자료를 추가하고 저장합니다.</li><li>로컬 폴더 설정은 소스 추가와 별개입니다. 필요한 경우에만 설정합니다.</li></ol></div></figure>",
    "resources": [
      {
        "name": "project-setup-prompt.txt",
        "label": "프로젝트 환경 구성 요청문"
      },
      {
        "name": "weekly-report-source.txt",
        "label": "첨부 텍스트 · 주간 업무보고"
      }
    ],
    "guidedSteps": [
      {
        "selector": ".project-ref h3",
        "index": 0,
        "label": "프로젝트 설정을 엽니다."
      },
      {
        "selector": ".project-row .ref-highlight",
        "index": 0,
        "label": "사용 가능한 소스 오른쪽의 + 추가를 선택해 업무 자료를 추가하고 저장합니다."
      },
      {
        "selector": ".project-source-ref p:last-of-type",
        "index": 0,
        "label": "로컬 폴더 설정은 소스 추가와 별개입니다. 필요한 경우에만 설정합니다."
      }
    ]
  }
};
