(()=>{
  const data=window.UREI_INDEX;
  const workList=document.getElementById('workList');
  const referenceGrid=document.getElementById('referenceGrid');
  const emptyState=document.getElementById('emptyState');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // 作品ステータスの定義。data.js の status はこのキーのどれか。
  const STATUS={
    live:{label:'LIVE',note:'現在開ける作品'},
    development:{label:'IN DEVELOPMENT',note:'制作中・実験中'},
    seeking:{label:'SOURCE HUNTING',note:'URLやソースを捜索中'},
    archived:{label:'ARCHIVED',note:'ソースを保存済み'}
  };
  // 旧データ互換：status が "seeking" でも表示ラベルが IN DEVELOPMENT のものは制作中として扱う。
  const statusOf=w=>{
    if(w.status==='seeking'&&w.statusLabel==='IN DEVELOPMENT') return 'development';
    return STATUS[w.status]?w.status:'seeking';
  };

  // 索引番号は data の no を使い、無ければ登録順で固定する（フィルター後の順位は使わない）。
  const works=data.works.map((w,i)=>({...w,status:statusOf(w),no:Number.isFinite(w.no)?w.no:i+1,genres:Array.isArray(w.genres)?w.genres:[]}));

  // ジャンル：data.genres の順にタブを並べ、最後に未分類（UNSORTED）を置く。
  const genres=[{id:'all',label:'ALL',note:'すべての作品'},...(data.genres||[]),{id:'unsorted',label:'UNSORTED',note:'ジャンル未設定'}];
  const genreLabel=id=>(genres.find(g=>g.id===id)||{label:String(id).toUpperCase()}).label;
  const inGenre=(w,g)=>g==='all'||(g==='unsorted'?w.genres.length===0:w.genres.includes(g));
  const state={genre:'all',status:'all',words:[]};

  // 検索：全角半角・大文字小文字・ひらがなカタカナ・ū などの記号の違いを無視する。
  const fold=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').normalize('NFKC').toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
  const dateOf=w=>(data.dates&&data.dates[w.id])?{date:data.dates[w.id],label:'更新'}:w.added?{date:w.added,label:'登録'}:null;
  works.forEach(w=>{
    const g=w.genres.map(id=>genres.find(x=>x.id===id)).filter(Boolean),d=dateOf(w);
    const text=[w.id,w.title,w.description,w.origin,w.statusLabel,(STATUS[w.status]||{}).note,...g.map(x=>x.label+' '+x.note),...(w.tags||[]),(data.keywords||{})[w.id],d&&(d.date+' '+d.date.replace(/-/g,'.')),'no.'+String(w.no).padStart(2,'0')].join(' ');
    const f=fold(text);w.find=f+' '+f.replace(/[\s・\-—✝†︎()（）]/g,'');
  });
  const hit=w=>state.words.every(k=>w.find.includes(k));

  // 版表示：data.meta.updated（YYYY-MM-DD）を明示的に表示する。
  const updated=data.meta&&data.meta.updated;
  const editionDate=document.getElementById('editionDate');
  if(updated&&editionDate){
    editionDate.innerHTML=`<time datetime="${esc(updated)}">${esc(updated.replace(/-/g,'.'))}</time>`;
    editionDate.setAttribute('aria-label',`最終更新 ${updated}`);
  }

  function workCard(w){
    const no=String(w.no).padStart(2,'0');
    const st=STATUS[w.status];
    const label=w.statusLabel||st.label;
    const internal=w.url&&w.url.startsWith('#');
    let title;
    if(w.url){
      const attrs=internal?'':w.download?' download':' target="_blank" rel="noopener"';
      const hint=internal?'（このページ内へ移動）':w.download?'（zipをダウンロード）':'（新しいタブで開く）';
      title=`<a class="work-link" href="${esc(w.url)}"${attrs}>${esc(w.title)}<span class="sr-only">${hint}</span></a>`;
    }else{
      title=`${esc(w.title)}<span class="sr-only">（公開URL未登録）</span>`;
    }
    return `<article class="work-card ${esc(w.status)}${w.url?' has-link':' no-link'}" data-id="${esc(w.id||'')}" style="--card-ink:${esc(w.ink)}" aria-labelledby="work-${esc(w.id)}">
        <span class="work-no" aria-hidden="true">${esc(no)}</span>
        <h3 class="work-title" id="work-${esc(w.id)}"><span class="sr-only">No.${esc(no)} </span>${title}</h3>
        <p class="work-description">${esc(w.description)}</p>
        ${w.genres.length||(w.tags&&w.tags.length)?`<p class="work-genres">${[...w.genres.map(genreLabel),...(w.tags||[])].map(esc).join(' · ')}</p>`:''}
        <p class="work-meta">${esc(w.origin)}<br>${(d=>d?`<time class="work-date" datetime="${esc(d.date)}">${d.label} ${esc(d.date.replace(/-/g,'.'))}</time><br>`:'')(dateOf(w))}<i class="work-stamp"><span class="sr-only">状態：</span>${esc(label)}</i></p>
      </article>`;
  }

  function renderWorks(){
    const list=works.filter(w=>hit(w)&&inGenre(w,state.genre)&&(state.status==='all'||w.status===state.status));
    emptyState.hidden=list.length>0;
    emptyState.textContent=state.words.length?'見つかりませんでした。別の言葉でお試しください。':'この分類には、まだ作品がありません。';
    const fc=document.getElementById('findCount');if(fc)fc.textContent=state.words.length?`${list.length}件`:'';
    workList.innerHTML=list.map(workCard).join('');
  }

  referenceGrid.innerHTML=data.references.map(r=>`<a class="reference-card" href="${esc(r.url)}" target="_blank" rel="noopener" style="--ref-color:${esc(r.color)}">
    <small>${esc(r.source)}</small><h3>${esc(r.title)}</h3><p>${esc(r.note)}</p><span class="reference-tags">${r.tags.map(esc).join(' · ')}</span>
  </a>`).join('');

  const genreTabs=document.getElementById('genreTabs');
  genreTabs.innerHTML=genres.map(g=>{
    const n=works.filter(w=>inGenre(w,g.id)).length;
    return `<button class="genre-tab${g.id==='all'?' active':''}${n?'':' empty'}" type="button" data-genre="${esc(g.id)}" aria-pressed="${g.id==='all'}" title="${esc(g.note||'')}">${esc(g.label)}<sup aria-label="${n}件">${n}</sup></button>`;
  }).join('');

  const filters=[...document.querySelectorAll('.filter')];
  const tabs=[...genreTabs.querySelectorAll('.genre-tab')];
  const filterStatus=document.getElementById('filterStatus');
  function press(group,button){group.forEach(b=>{const on=b===button;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}
  function announce(){
    if(!filterStatus) return;
    const g=tabs.find(b=>b.dataset.genre===state.genre), f=filters.find(b=>b.dataset.filter===state.status);
    filterStatus.textContent=`${genreLabel(state.genre)} / ${f?f.textContent:'ALL'}：${workList.children.length}件`;
  }
  filters.forEach(button=>button.addEventListener('click',()=>{press(filters,button);state.status=button.dataset.filter;renderWorks();announce();}));
  tabs.forEach(button=>button.addEventListener('click',()=>{press(tabs,button);state.genre=button.dataset.genre;renderWorks();announce();}));

  // 打ち始めたら分類を ALL に戻して全作品から探す。そのあとタブを押せば、結果をさらに絞り込める。
  const box=document.getElementById('workSearch'),clearBtn=document.getElementById('searchClear');
  if(box){
    const run=()=>{
      const was=state.words.length;
      state.words=fold(box.value).split(/\s+/).filter(Boolean);
      clearBtn.hidden=!box.value;
      if(!was&&state.words.length){state.genre='all';state.status='all';press(tabs,tabs[0]);press(filters,filters[0]);}
      renderWorks();announce();
    };
    box.addEventListener('input',run);
    box.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.value){e.stopPropagation();box.value='';run();}});
    clearBtn.addEventListener('click',()=>{box.value='';run();box.focus();});
  }

  const menu=document.getElementById('siteNav'),menuButton=document.getElementById('menuButton');
  const closeMenu=(focusButton)=>{menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');if(focusButton)menuButton.focus();};
  menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))closeMenu(true);});

  const pulse=document.getElementById('inkPulse');
  document.getElementById('inkButton').addEventListener('click',()=>{pulse.classList.remove('go');requestAnimationFrame(()=>pulse.classList.add('go'));});
  pulse.addEventListener('animationend',()=>pulse.classList.remove('go'));
  const onScroll=()=>document.body.classList.toggle('scrolled',window.scrollY>120);
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  renderWorks();
})();
