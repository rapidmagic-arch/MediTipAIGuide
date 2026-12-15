/* 공통 초기화. 페이지에 필요한 요소가 존재하는 경우에만 기능을 연결한다. */
(() => {
  const ui = window.MEDITIP_UI || {};
  for (const name of ['practice-preview', 'clipboard', 'navigation', 'faq', 'capture-renderer']) {
    if (typeof ui[name] === 'function') ui[name]();
  }
})();
