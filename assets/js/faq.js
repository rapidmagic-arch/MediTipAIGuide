/* FAQ: search, categories and example visibility */
window.MEDITIP_UI = window.MEDITIP_UI || {};
window.MEDITIP_UI.faq = function () {
  const input = document.querySelector('#faq-search');
  if (!input) return;
  const cards = [...document.querySelectorAll('.qa')];
  const groups = [...document.querySelectorAll('.faq-topic')];
  const buttons = [...document.querySelectorAll('.topic-button')];
  const examples = [...document.querySelectorAll('.faq-dialogue')];
  const openAll = document.querySelector('#faq-open-all');
  const closeAll = document.querySelector('#faq-close-all');
  const norm = s => s.normalize('NFKC').toLocaleLowerCase('ko');
  let topic = 'all';
  function updateExampleCount() {
    const opened = examples.filter(d => d.open).length;
    document.querySelector('#faq-example-count').textContent = `${opened} / ${examples.length}개 열림`;
    openAll.disabled = opened === examples.length;
    closeAll.disabled = opened === 0;
  }
  function render() {
    const words = norm(input.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach(c => {
      const matches = (topic === 'all' || c.closest('.faq-topic').id === topic) && words.every(w => norm(c.textContent).includes(w));
      c.hidden = !matches;
      if (matches) count++;
    });
    groups.forEach(g => g.hidden = ![...g.querySelectorAll('.qa')].some(c => !c.hidden));
    document.querySelector('#faq-count').textContent = `${count} / ${cards.length}개 문답`;
    document.querySelector('#faq-empty').hidden = count !== 0;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)));
    document.querySelectorAll('.contents-tree a[href^="#faq-"]').forEach(a=>{if(a.getAttribute('href')==='#'+topic)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }
  input.addEventListener('input', render);
  function updateHash(){try{history.replaceState(null,'',topic==='all'?location.href.split('#')[0]:'#'+topic);}catch(e){/* local preview may restrict history */}}
  buttons.forEach(b => b.addEventListener('click', () => { topic = b.dataset.topic; render(); updateHash(); }));
  document.querySelector('#faq-reset').addEventListener('click', () => { input.value = ''; topic = 'all'; render(); updateHash(); input.focus(); });
  openAll.addEventListener('click', () => { examples.forEach(d => d.open = true); updateExampleCount(); });
  closeAll.addEventListener('click', () => { examples.forEach(d => d.open = false); updateExampleCount(); });
  examples.forEach(d => d.addEventListener('toggle', updateExampleCount));
  function applyHash(){const id=location.hash.slice(1);if(groups.some(g=>g.id===id)){input.value='';topic=id;render();requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));}}
  window.addEventListener('hashchange',applyHash);
  document.querySelectorAll('.contents-tree a[href^="#faq-"]').forEach(a=>a.addEventListener('click',()=>{const id=a.getAttribute('href').slice(1);input.value='';topic=id;render();}));
  render(); applyHash(); updateExampleCount();
};
