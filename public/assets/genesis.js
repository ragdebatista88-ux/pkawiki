(() => {
  'use strict';
  const dungeons = window.PKA_GENESIS || [];
  const root = document.getElementById('genesis-dungeons');
  const modal = document.getElementById('genesis-attack-modal');
  if (!root || !modal) return;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bi = pair => Array.isArray(pair)
    ? '<span data-lang-only="es">'+escape(pair[0])+'</span><span data-lang-only="pt-BR">'+escape(pair[1])+'</span>'
    : escape(pair);
  const isPT = () => document.documentElement.lang === 'pt-BR';
  const local = value => Array.isArray(value) ? value[isPT()?1:0] : value;
  const types = {
    normal:['Normal','Normal'],rock:['Roca','Pedra'],ground:['Tierra','Terra'],water:['Agua','Água'],
    dark:['Siniestro','Sombrio'],fighting:['Lucha','Lutador'],grass:['Planta','Planta'],steel:['Acero','Aço'],
    ice:['Hielo','Gelo'],electric:['Eléctrico','Elétrico'],fire:['Fuego','Fogo'],poison:['Veneno','Veneno'],
    flying:['Volador','Voador'],psychic:['Psíquico','Psíquico'],bug:['Bicho','Inseto'],ghost:['Fantasma','Fantasma'],
    dragon:['Dragón','Dragão'],fairy:['Hada','Fada']
  };
  const asset = name => 'assets/genesis/'+String(name).split('/').map(encodeURIComponent).join('/');
  const badges = values => values.map(t => '<span class="gen-type typeBadge type-'+escape(t)+'">'+bi(types[t] || t)+'</span>').join('');
  const pending = ['Por confirmar','A confirmar'];
  const locationFigure = d => d.map ? '<figure class="gen-guide-figure gen-location-figure">'+
    '<a href="'+asset(d.map.image)+'" target="_blank" rel="noopener"><img src="'+asset(d.map.image)+'" width="'+escape(d.map.width)+'" height="'+escape(d.map.height)+'" loading="lazy" decoding="async" alt="'+escape('Mapa — '+d.name)+'"></a>'+
    '<figcaption><strong>'+bi(['Cómo llegar','Como chegar'])+'</strong> '+bi(d.route)+' <span class="gen-map-hint">'+bi(['Pulsa el mapa para ampliarlo.','Clique no mapa para ampliá-lo.'])+'</span></figcaption></figure>' : '';

  root.innerHTML = dungeons.map(d => {
    const multi = d.bosses.length > 1;
    return '<article class="gen-card" id="gen-'+escape(d.id)+'" aria-labelledby="gen-title-'+escape(d.id)+'">'+
      '<header class="gen-card-header"><h3 id="gen-title-'+escape(d.id)+'">'+escape(d.name)+'</h3>'+
      '<span class="gen-count">'+bi(multi?['2 jefes','2 bosses']:['1 jefe','1 boss'])+'</span></header>'+
      '<div class="gen-boss-grid'+(multi?' gen-boss-grid--dual':'')+'">'+
      d.bosses.map((b,i) => '<div class="gen-boss"><div class="gen-portrait"><img src="'+asset(b.image)+'" alt="'+escape(b.name)+'" loading="lazy" decoding="async"></div>'+
      '<div class="gen-boss-info">'+(multi?'<strong>'+escape(b.name)+'</strong>':'')+
      '<div class="gen-types">'+badges(b.types)+'</div>'+
      (b.note?'<p class="gen-boss-note">'+bi(b.note)+'</p>':'')+
      '<button type="button" class="gen-btn gen-attack-open" data-dungeon="'+escape(d.id)+'" data-boss="'+i+'">'+
      bi(multi?['Ataques de '+b.name,'Ataques de '+b.name]:['Ver ataques','Ver ataques'])+
      ' <span class="gen-move-count">'+b.moves.filter(m=>!m.mechanic).length+'</span></button></div></div>').join('')+
      '</div><p class="gen-summary">'+bi(d.summary)+'</p>'+
      (d.suggestedPokemon?'<div class="gen-suggested"><img src="'+escape(d.suggestedPokemon.icon)+'" alt="" width="40" height="40" loading="lazy" decoding="async"><div><span class="gen-label">'+bi(['Pokémon recomendado','Pokémon recomendado'])+'</span><strong>'+escape(d.suggestedPokemon.name)+'</strong></div>'+badges([d.suggestedPokemon.type])+'</div>':'')+
      (d.strategy?'<p class="gen-strategy"><strong>'+bi(['Estrategia: ','Estratégia: '])+'</strong>'+bi(d.strategy)+'</p>':'')+
      '<div class="gen-recommend"><span class="gen-label">'+bi(multi?['Tipos eficaces contra ambos','Tipos eficazes contra ambos']:['Tipos eficaces para atacar','Tipos eficazes para atacar'])+'</span><div class="gen-types">'+badges(d.recommended)+'</div></div>'+
      '<dl class="gen-details">'+[
        [['Modalidad','Modalidade'],['Solo','Solo']],
        [['Entrada','Entrada'],d.entry || ['Cerca de su hábitat natural; punto exacto pendiente','Perto do habitat natural; ponto exato pendente']],
        [['Tier mínimo','Tier mínimo'],d.level || ['T2/T3 a UR según dificultad','T2/T3 a UR conforme a dificuldade']],
        [['Recompensas','Recompensas'],d.rewards || ['Genesis Tokens y drops según dificultad','Genesis Tokens e drops conforme a dificuldade']]
      ].map(([label,value])=>'<div><dt>'+bi(label)+'</dt><dd>'+bi(value)+'</dd></div>').join('')+
      '</dl>'+locationFigure(d)+'</article>';
  }).join('');
  document.getElementById('genesis-count').textContent = dungeons.length;

  const title = document.getElementById('gen-modal-title');
  const moves = document.getElementById('gen-move-list');
  const phase = document.getElementById('gen-phase');
  const moveName = document.getElementById('gen-move-name');
  const desc = document.getElementById('gen-desc');
  const image = document.getElementById('gen-attack-image');
  const tip = document.getElementById('gen-tip');
  const count = document.getElementById('gen-position');
  const prev = document.getElementById('gen-prev');
  const next = document.getElementById('gen-next');
  const close = document.getElementById('gen-close');
  const zoom = document.getElementById('gen-zoom');
  const stage = document.getElementById('gen-stage');
  let boss = null, index = 0, lastFocus = null, zoomed = false;
  function updateZoom(value) {
    zoomed = value;
    stage.classList.toggle('gen-zoomed',zoomed);
    zoom.setAttribute('aria-pressed',String(zoomed));
    zoom.innerHTML=bi(zoomed?['Ajustar imagen','Ajustar imagem']:['Ampliar imagen','Ampliar imagem']);
  }
  function showMove(i) {
    if (!boss || i < 0 || i >= boss.moves.length) return;
    index = i;
    const m = boss.moves[i];
    title.textContent = boss.name;
    phase.innerHTML = m.phase ? bi(['Fase '+m.phase,'Fase '+m.phase]) : '';
    phase.hidden = !m.phase;
    moveName.innerHTML = bi(m.name)+(m.pending?' <span class="gen-pending">'+bi(['Nombre por confirmar','Nome a confirmar'])+'</span>':'');
    desc.innerHTML = bi(m.desc);
    image.src = asset(m.image);
    image.alt = boss.name+' — '+local(m.name);
    tip.hidden = !m.tip;
    tip.innerHTML = m.tip ? '<strong>'+bi(m.mechanic?['Cómo superarla: ','Como superar: ']:['Cómo esquivarlo: ','Como desviar: '])+'</strong>'+bi(m.tip) : '';
    count.textContent = (i+1)+' / '+boss.moves.length;
    prev.disabled = i===0;
    next.disabled = i===boss.moves.length-1;
    moves.querySelectorAll('button').forEach((b,j)=>{
      b.classList.toggle('gen-active',j===i);
      if (j===i) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current');
    });
    updateZoom(false);
    stage.scrollTop=0;
    stage.scrollLeft=0;
  }
  function openBoss(dungeon,bossIndex,button) {
    boss=dungeon.bosses[bossIndex];
    if (!boss || !boss.moves.length) return;
    lastFocus=button;
    let lastPhase = null;
    moves.innerHTML=boss.moves.map((m,i)=>{
      const phaseHeader=m.phase && lastPhase!==m.phase?'<span class="gen-list-phase">'+bi(['Fase '+m.phase,'Fase '+m.phase])+'</span>':'';
      lastPhase=m.phase;
      return phaseHeader+'<button type="button" data-move="'+i+'">'+bi(m.name)+'</button>';
    }).join('');
    showMove(0);
    modal.showModal();
    document.body.classList.add('gen-modal-open');
    close.focus();
  }
  root.addEventListener('click',e=>{
    const btn=e.target.closest('.gen-attack-open');
    if (!btn) return;
    const d=dungeons.find(x=>x.id===btn.dataset.dungeon);
    if (d) openBoss(d,Number(btn.dataset.boss),btn);
  });
  moves.addEventListener('click',e=>{
    const btn=e.target.closest('button[data-move]');
    if (btn) showMove(Number(btn.dataset.move));
  });
  prev.addEventListener('click',()=>showMove(index-1));
  next.addEventListener('click',()=>showMove(index+1));
  close.addEventListener('click',()=>modal.close());
  zoom.addEventListener('click',()=>updateZoom(!zoomed));
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  modal.addEventListener('keydown',e=>{
    if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
      e.preventDefault();
      showMove(index+(e.key==='ArrowRight'?1:-1));
    }
  });
  modal.addEventListener('close',()=>{
    document.body.classList.remove('gen-modal-open');
    image.removeAttribute('src');
    lastFocus?.focus();
  });
  document.addEventListener('pka:languagechange',()=>{
    if (modal.open && boss) image.alt=boss.name+' — '+local(boss.moves[index].name);
    close.setAttribute('aria-label',isPT()?'Fechar':'Cerrar');
  });
})();

/* Visor compartido de mapas y capturas de Genesis, independiente del modal de ataques. */
(() => {
  const guide=document.querySelector('.genesis-main');
  const modal=document.getElementById('genesis-guide-modal');
  if(!guide||!modal||typeof modal.showModal!=='function')return;
  const image=document.getElementById('gen-guide-modal-img');
  const caption=document.getElementById('gen-guide-modal-caption');
  const stage=document.getElementById('gen-guide-stage');
  const close=document.getElementById('gen-guide-close');
  const zoom=document.getElementById('gen-guide-zoom');
  let lastFocus=null;
  function setZoom(value){
    stage.classList.toggle('gen-zoomed',value);
    zoom.setAttribute('aria-pressed',String(value));
    zoom.innerHTML=value?'<span data-lang-only="es">Ajustar imagen</span><span data-lang-only="pt-BR">Ajustar imagem</span>':'<span data-lang-only="es">Ampliar imagen</span><span data-lang-only="pt-BR">Ampliar imagem</span>';
    stage.scrollTop=0;
    stage.scrollLeft=0;
  }
  guide.addEventListener('click',e=>{
    const link=e.target.closest('.gen-guide-figure a');
    if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const fig=link.closest('figure');
    const img=link.querySelector('img');
    lastFocus=link;
    image.src=link.href;
    image.alt=img.alt;
    caption.innerHTML=fig.querySelector('figcaption').innerHTML;
    setZoom(false);
    modal.showModal();
    document.body.classList.add('gen-modal-open');
    close.focus();
  });
  close.addEventListener('click',()=>modal.close());
  zoom.addEventListener('click',()=>setZoom(zoom.getAttribute('aria-pressed')!=='true'));
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  modal.addEventListener('close',()=>{
    document.body.classList.remove('gen-modal-open');
    image.removeAttribute('src');
    lastFocus?.focus();
  });
})();
