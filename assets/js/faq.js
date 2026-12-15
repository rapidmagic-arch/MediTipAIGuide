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
  const searchable = '.qnum,h3,.answer,.faq-related,.faq-scenario,.faq-sample pre,.faq-turn-user pre,.faq-ai-bubble,.faq-tip';
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('ko',{granularity:'grapheme'}) : null;
  const autoOpened = new Set();
  function clearHighlights(){
    document.querySelectorAll('mark.faq-hit').forEach(m=>{const p=m.parentNode;m.replaceWith(document.createTextNode(m.textContent));p.normalize();});
  }
  function mapText(block){
    const nodes=[]; const walk=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);let n,raw='';
    while(n=walk.nextNode()){if(!n.parentElement.closest('button,script,style')){nodes.push({node:n,start:raw.length,end:raw.length+n.length});raw+=n.data;}}
    const offsets=[];let text='';
    const segments=segmenter?segmenter.segment(raw):Array.from(raw).map((segment,i,all)=>({segment,index:all.slice(0,i).join('').length}));
    for(const {segment,index} of segments){const value=norm(segment);text+=value;for(let i=0;i<value.length;i++)offsets.push([index,index+segment.length]);}
    return {nodes,text,offsets};
  }
  function highlight(mapped,words){
    const {nodes,text,offsets}=mapped;const spans=[];
    for(const word of words){let pos=0;while((pos=text.indexOf(word,pos))!==-1){spans.push([offsets[pos][0],offsets[pos+word.length-1][1]]);pos+=Math.max(1,word.length);}}
    spans.sort((a,b)=>a[0]-b[0]);const merged=[];
    for(const span of spans){const last=merged.at(-1);if(last&&span[0]<=last[1])last[1]=Math.max(last[1],span[1]);else merged.push(span);}
    for(const {node,start,end} of nodes){const hits=merged.filter(([a,b])=>a<end&&b>start).map(([a,b])=>[Math.max(0,a-start),Math.min(end-start,b-start)]);if(!hits.length)continue;const frag=document.createDocumentFragment();let pos=0;for(const [a,b] of hits){if(a>pos)frag.append(document.createTextNode(node.data.slice(pos,a)));const mark=document.createElement('mark');mark.className='faq-hit';mark.textContent=node.data.slice(a,b);frag.append(mark);pos=b;}if(pos<node.length)frag.append(document.createTextNode(node.data.slice(pos)));node.replaceWith(frag);}
  }
  function render() {
    clearHighlights();autoOpened.forEach(d=>d.open=false);autoOpened.clear();
    const words = [...new Set(norm(input.value).trim().split(/\s+/).filter(Boolean))];
    let count = 0;
    cards.forEach(c => {
      const blocks=[...c.querySelectorAll(searchable)];
      const mapped=words.length?blocks.map(mapText):[];
      const matches = (topic === 'all' || c.closest('.faq-topic').id === topic) && words.every(w => mapped.some(m=>m.text.includes(w)));
      c.hidden = !matches;
      if (matches) {count++;if(words.length){mapped.forEach(m=>highlight(m,words));c.querySelectorAll('.faq-dialogue').forEach(d=>{if(!d.open&&d.querySelector('.faq-dialogue-body .faq-hit')){d.open=true;autoOpened.add(d);}});}}
    });
    groups.forEach(g => g.hidden = ![...g.querySelectorAll('.qa')].some(c => !c.hidden));
    document.querySelector('#faq-count').textContent = `${count} / ${cards.length}개 문답`;
    document.querySelector('#faq-empty').hidden = count !== 0;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)));
    document.querySelectorAll('.contents-tree a[href^="#faq-"]').forEach(a=>{if(a.getAttribute('href')==='#'+topic)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    updateExampleCount();
  }
  input.addEventListener('input', render);
  function updateHash(){try{history.replaceState(null,'',topic==='all'?location.href.split('#')[0]:'#'+topic);}catch(e){/* local preview may restrict history */}}
  buttons.forEach(b => b.addEventListener('click', () => { topic = b.dataset.topic; render(); updateHash(); }));
  document.querySelector('#faq-reset').addEventListener('click', () => { input.value = ''; topic = 'all'; render(); updateHash(); input.focus(); });
  openAll.addEventListener('click', () => { autoOpened.clear(); examples.forEach(d => d.open = true); updateExampleCount(); });
  closeAll.addEventListener('click', () => { autoOpened.clear(); examples.forEach(d => d.open = false); updateExampleCount(); });
  examples.forEach(d => d.addEventListener('toggle', updateExampleCount));
  function applyHash(){const id=location.hash.slice(1);if(groups.some(g=>g.id===id)){input.value='';topic=id;render();requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));}}
  window.addEventListener('hashchange',applyHash);
  document.querySelectorAll('.contents-tree a[href^="#faq-"]').forEach(a=>a.addEventListener('click',()=>{const id=a.getAttribute('href').slice(1);input.value='';topic=id;render();}));
  render(); applyHash(); updateExampleCount();
};
