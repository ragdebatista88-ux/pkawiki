(()=>{
const D=window.PKA_DATA||{};
const STAR={
 'T3':{dd:2,kk:2,pct:2},'T2':{dd:3,kk:3,pct:4},'T1':{dd:6,kk:6,pct:6},
 'Super Rare':{dd:8,kk:8,pct:8},'Ultra Rare':{dd:12,kk:24,pct:10},'Legendary':{dd:24,kk:48,pct:15},'Mythic':{dd:null,kk:null,pct:25}
};
const tierAliases={'SR':'Super Rare','UR':'Ultra Rare'};
const fmt=n=>Number(n).toLocaleString('es-MX',{maximumFractionDigits:2});
const tierRows=()=> (D.tierList||[]).map(x=>({name:String(x['Pokémon']||'').trim(),tier:tierAliases[x.Tier]||x.Tier})).filter(x=>x.name&&STAR[x.tier]);
function starCost(tier,from,to){
 const cfg=STAR[tier],known=cfg.kk!==null;
 let dd=known?0:null,kk=known?0:null,steps=[];
 for(let s=0;s<to;s++){
  const qty=Math.pow(2,to-s-1)-(s<from?Math.pow(2,from-s-1):0);
  if(qty<=0)continue;
  const unitDd=known?cfg.dd*(s+1):null,unitKk=known?cfg.kk*(s+1):null;
  const subDd=known?unitDd*qty:null,subKk=known?unitKk*qty:null;
  if(known){dd+=subDd;kk+=subKk;}
  steps.push({from:s,to:s+1,qty,unitDd,unitKk,dd:subDd,kk:subKk});
 }
 return {dd,kk,known,steps,pokes:Math.pow(2,to)-Math.pow(2,from),fusions:steps.reduce((n,x)=>n+x.qty,0)};
}
function initStar(){
 const el=document.querySelector('#starCalculator');if(!el)return;
 const pokes=tierRows(),bi=(es,pt)=>`<span data-lang-only="es">${es}</span><span data-lang-only="pt-BR">${pt}</span>`;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pending=bi('Por confirmar','A confirmar');
 el.setAttribute('data-no-i18n','');
 el.innerHTML=`<div class="calcLayout"><section class="calcPanel"><div class="calcPanelHead"><div><h2>${bi('Configura la ascensión','Configure a ascensão')}</h2><p>${bi('Busca un Pokémon o selecciona el tier directamente.','Busque um Pokémon ou selecione o tier diretamente.')}</p></div></div><label class="calcField">Pokémon <input id="scPoke" list="scPokes" placeholder="Shiny Venusaur"><datalist id="scPokes">${pokes.map(x=>`<option value="${esc(x.name)}">${esc(x.tier)}</option>`).join('')}</datalist></label><label class="calcField">Tier <select id="scTier">${Object.keys(STAR).map(t=>`<option>${t}</option>`).join('')}</select></label><div class="calcTwo"><label class="calcField">${bi('Star actual','Star atual')} <select id="scFrom">${[0,1,2,3,4].map(n=>`<option value="${n}">${n}★</option>`).join('')}</select></label><label class="calcField">${bi('Star objetivo','Star desejada')} <select id="scTo">${[1,2,3,4,5].map(n=>`<option value="${n}">${n}★</option>`).join('')}</select></label></div><div class="callout"><b>${bi('Modalidad única de KK','Faixa única de KK')}</b><p>${bi('Desde el 22/12 ya no se elige modalidad. Los KK de Ultra Rare y Legendary se duplicaron.','Desde 22/12 não se escolhe mais a faixa. Os KK de Ultra Rare e Legendary dobraram.')}</p></div></section><section class="calcPanel calcResult" id="scResult"></section></div><div class="calcReference"><h2>${bi('Referencia estimada por fusión','Referência estimada por fusão')}</h2><p>${bi('Se conserva el componente DD de la antigua opción KK; verifica el precio final en el juego. El precio Mythic está pendiente de confirmación.','Mantém-se o componente DD da antiga opção KK; confira o preço final no jogo. O preço Mythic aguarda confirmação.')}</p><div class="guideTable"><table><thead><tr><th>Tier</th><th>0→1★</th><th>1→2★</th><th>2→3★</th><th>3→4★</th><th>4→5★</th></tr></thead><tbody>${Object.entries(STAR).map(([t,c])=>`<tr><td><b>${t}</b></td>${c.kk===null?`<td colspan="5">${pending}</td>`:[1,2,3,4,5].map(s=>`<td>${c.dd*s} DD + ${c.kk*s}kk</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
 const poke=el.querySelector('#scPoke'),tier=el.querySelector('#scTier'),from=el.querySelector('#scFrom'),to=el.querySelector('#scTo');
 function draw(){
  let a=+from.value,b=+to.value;if(b<=a){b=Math.min(5,a+1);to.value=b;}
  const r=starCost(tier.value,a,b),pct=STAR[tier.value].pct*(b-a);
  el.querySelector('#scResult').innerHTML=`<h2>${a}★ → ${b}★ · ${tier.value}</h2><div class="resultBig"><div><small>DD ${bi('estimados','estimados')}</small><strong>${r.known?fmt(r.dd):pending}</strong></div><div><small>Gold ${bi('estimado','estimado')}</small><strong>${r.known?fmt(r.kk)+'kk':pending}</strong></div><div><small>${bi('Pokémon base adicionales','Pokémon base adicionais')}</small><strong>${fmt(r.pokes)}</strong></div></div><div class="starSteps">${r.steps.map(x=>`<div><span>${x.from}★ → ${x.to}★ <small>× ${x.qty}</small></span><b>${r.known?fmt(x.dd)+' DD + '+fmt(x.kk)+'kk':pending}</b>${r.known?`<small>${x.qty} × (${fmt(x.unitDd)} DD + ${fmt(x.unitKk)}kk)</small>`:''}</div>`).join('')}</div><div class="calcBonus"><span>${bi('Bono ganado en este tramo','Bônus obtido nesta etapa')}</span><b>+${pct}% ${bi('de daño','de dano')}</b></div><p class="calcNote"><b>${fmt(r.fusions)} ${bi('fusiones totales','fusões totais')}.</b> ${bi('Incluye todas las fusiones necesarias para preparar el material. Desde T1 puedes usar especies distintas del mismo tier y la misma Star. Los Mega solo usan Mega compatibles; los Pokémon normales no sirven para ascender Shinies. T2 y T3 conservan el requisito de misma especie.','Inclui todas as fusões necessárias para preparar o material. A partir de T1, pode usar espécies diferentes do mesmo tier e da mesma Star. Megas só usam Megas compatíveis; Pokémon normais não servem para estrelar Shinies. T2 e T3 mantêm o requisito de mesma espécie.')}</p><p class="calcNote"><a href="sistema-star.html">${bi('Ver reglas y costos','Ver regras e custos')} →</a></p>`;
 }
 function syncPoke(){const hit=pokes.find(x=>x.name.toLowerCase()===poke.value.trim().toLowerCase());if(hit)tier.value=hit.tier;draw();}
 poke.addEventListener('input',syncPoke);poke.addEventListener('change',syncPoke);[tier,from,to].forEach(x=>x.addEventListener('change',draw));draw();
}
const DMG={
 'DPS Finalizador':{'T3':40000,'T2':50000},
 'DPS HardCC':{'T3':35000,'T2':45000,'T1':54000,'Super Rare':60000,'Ultra Rare':70000,'Legendary':80000,'Mythic':90000},
 'Off Tank':{'T3':30000,'T2':40000,'T1':50000,'Super Rare':55000,'Ultra Rare':65000,'Legendary':75000,'Mythic':80000},
 'Tanker':{'T3':30000,'T2':30000,'T1':32000,'Super Rare':32000,'Ultra Rare':34000,'Legendary':35000,'Mythic':35000}
};
const STAR_PCT={'T3':2,'T2':4,'T1':6,'Super Rare':8,'Ultra Rare':10,'Legendary':15,'Mythic':0};
const TRAINING={
 attack:{label:'Attack Training',icon:'⚔️',gain:.1,unit:'% daño'},
 defense:{label:'Defense Training',icon:'🛡️',gain:.05,unit:'% defensa'},
 hp:{label:'HP Training',icon:'❤️',gain:.1,unit:'% vida'},
 critDamage:{label:'Critical Damage',icon:'💥',gain:.1,unit:'% daño crítico'},
 critChance:{label:'Critical Chance',icon:'🎯',gain:.1,unit:'pp crítico'},
 critResist:{label:'Critical Resistance',icon:'🔰',gain:.1,unit:'pp resistencia'},
 precision:{label:'Precision Training',icon:'👁️',gain:.2,unit:'pp precisión'},
 evasion:{label:'Evasion Training',icon:'💨',gain:.2,unit:'pp evasión'}
};
const newDamageSlot=()=>({poke:'',tier:'T1',role:'DPS HardCC',stars:0,boost:0,buff:0,training:{attack:0,defense:0,hp:0,critDamage:0,critChance:0,critResist:0,precision:0,evasion:0}});
function initDamage(){
 const el=document.querySelector('#damageCalculator');if(!el)return;
 const pokes=(D.tierList||[]).map(x=>({name:String(x.Pokémon||'').trim(),tier:tierAliases[x.Tier]||x.Tier})).filter(x=>x.name);
 let slots=[0,1,2].map(()=>newDamageSlot());
 function trainingPanel(s){
  const t=s.training||newDamageSlot().training;
  const active=Object.values(t).filter(Number).length;
  return `<details class="trainingConfig"><summary><span><b>🏋️ Training</b><small>${active?`${active} atributo${active===1?'':'s'} configurado${active===1?'':'s'}`:'Configurar entrenamientos del Pokémon'}</small></span><span class="trainingChevron">⌄</span></summary><div class="trainingIntro"><p>Ingresa el <b>nivel de Training</b> de cada atributo. Los bonos se calculan con los valores documentados en la wiki.</p><button type="button" class="clearTraining">Limpiar Training</button></div><div class="trainingGrid">${Object.entries(TRAINING).map(([k,c])=>`<label class="trainingItem"><span class="trainingIcon">${c.icon}</span><span class="trainingText"><b>${c.label}</b><small>+${c.gain}${c.unit.includes('pp')?'':'%'} por nivel</small></span><input data-training="${k}" type="number" min="0" max="1000" step="1" value="${t[k]||0}" aria-label="Nivel de ${c.label}"></label>`).join('')}</div><div class="trainingLive" data-training-summary></div></details>`;
 }
 function row(s,i){
  return `<div class="rotationRow" data-i="${i}"><div class="rotationPoke"><span class="slotNo">${i+1}</span><label>Pokémon<input data-k="poke" list="dcPokes" placeholder="Buscar Pokémon" value="${s.poke}"></label></div><label>Tier<select data-k="tier">${['T3','T2','T1','Super Rare','Ultra Rare','Legendary','Mythic'].map(t=>`<option ${t===s.tier?'selected':''}>${t}</option>`).join('')}</select></label><label>Rol<select data-k="role">${Object.keys(DMG).map(r=>`<option ${r===s.role?'selected':''}>${r}</option>`).join('')}</select></label><label>Stars<select data-k="stars">${[0,1,2,3,4,5].map(n=>`<option value="${n}" ${n===s.stars?'selected':''}>${n}★</option>`).join('')}</select></label><label>Boost<input data-k="boost" type="number" min="0" max="50" value="${s.boost}"></label><label>Buff %<input data-k="buff" type="number" min="0" max="500" step="1" value="${s.buff}"></label><button class="removeSlot" type="button" title="Quitar">×</button><div class="rowEstimate" data-est></div>${trainingPanel(s)}</div>`;
 }
 function trainingBonuses(s){const t=s.training||{};return {attack:(+t.attack||0)*.1,defense:(+t.defense||0)*.05,hp:(+t.hp||0)*.1,critDamage:(+t.critDamage||0)*.1,critChance:(+t.critChance||0)*.1,critResist:(+t.critResist||0)*.1,precision:(+t.precision||0)*.2,evasion:(+t.evasion||0)*.2};}
 function estimate(s){const base=(DMG[s.role]||{})[s.tier];if(!base)return null;const star=1+((STAR_PCT[s.tier]||0)*s.stars)/100;const boost=(150+3*s.boost)/150;const buff=1+s.buff/100;const tr=trainingBonuses(s);const attack=1+tr.attack/100;return {base,value:base*star*boost*buff*attack,star,boost,buff,training:tr,attack};}
 function render(){
  el.innerHTML=`<datalist id="dcPokes">${pokes.map(x=>`<option value="${x.name}">${x.tier}</option>`).join('')}</datalist><div class="damageTop"><div><span class="eyebrow">Rotación</span><h2>Tu equipo</h2><p>Agrega hasta 6 Pokémon. Configura Stars, Boost, buffs y los ocho atributos de Training sin saturar la vista.</p></div><button class="linkBtn" id="addSlot" ${slots.length>=6?'disabled':''}>+ Agregar Pokémon</button></div><div class="trainingLegend"><div><span>🏋️</span><div><b>Training por Pokémon</b><small>Abre la sección Training dentro de cada Pokémon para poner sus niveles. Attack sí entra directamente en el DPS; el resto se usa o se muestra según exista una fórmula segura.</small></div></div><a href="sistema-entrenamiento.html">Ver sistema de entrenamiento →</a></div><div id="rotationRows">${slots.map(row).join('')}</div><section class="calcPanel damageSummary" id="damageSummary"></section><div class="calcMethod"><h3>Cómo se estima</h3><p><b>DPS base:</b> tabla comunitaria de daño al nivel 150 sin bonus de Attack, según rol y tier.</p><p><b>Stars:</b> se aplica el porcentaje por Star del tier. <b>Boost:</b> como la guía indica que +1 Boost cuenta como 3 niveles para el daño de magias, se aproxima el aumento de nivel de forma lineal contra la referencia de nivel 150. Esta parte no es una fórmula oficial.</p><p><b>Training:</b> Attack suma +0.1% de daño por nivel y sí se incluye en el DPS. Defense (+0.05%/nivel) y HP (+0.1%/nivel) se consideran en la recomendación de aguante. Critical Damage, Critical Chance, Critical Resistance, Precision y Evasion muestran su bono, pero no alteran el DPS/aguante mientras falten valores base y una fórmula confirmada.</p><p><b>Buff %:</b> campo adicional para Global Buff, consumibles u otros bonos porcentuales. El resultado sirve para comparar configuraciones, no como daño exacto dentro del juego.</p></div>`;
  wire();update();
 }
 function wire(){
  el.querySelector('#addSlot').onclick=()=>{if(slots.length<6){slots.push(newDamageSlot());render();}};
  el.querySelectorAll('.rotationRow').forEach(r=>{
   const i=+r.dataset.i;
   r.querySelectorAll('[data-k]').forEach(inp=>{const ev=inp.tagName==='SELECT'?'change':'input';inp.addEventListener(ev,()=>{let k=inp.dataset.k,v=inp.value;if(['stars','boost','buff'].includes(k))v=Math.max(0,+v||0);slots[i][k]=v;if(k==='poke'){const hit=pokes.find(x=>x.name.toLowerCase()===String(v).trim().toLowerCase());if(hit&&['T3','T2','T1','Super Rare','Ultra Rare','Legendary','Mythic'].includes(hit.tier)){slots[i].tier=hit.tier;const ts=r.querySelector('[data-k="tier"]');if(ts)ts.value=hit.tier;}}update();});});
   r.querySelectorAll('[data-training]').forEach(inp=>inp.addEventListener('input',()=>{slots[i].training[inp.dataset.training]=Math.max(0,+inp.value||0);update();}));
   const clear=r.querySelector('.clearTraining');if(clear)clear.onclick=()=>{slots[i].training={...newDamageSlot().training};r.querySelectorAll('[data-training]').forEach(inp=>inp.value=0);update();};
   r.querySelector('.removeSlot').onclick=()=>{slots.splice(i,1);if(!slots.length)slots.push(newDamageSlot());render();};
  });
 }
 function durabilityScore(s){
  const roleBase={'Tanker':1.35,'Off Tank':1.18,'DPS HardCC':1.0,'DPS Finalizador':.92}[s.role]||1;
  const tierBase={'T3':1,'T2':1.03,'T1':1.06,'Super Rare':1.09,'Ultra Rare':1.12,'Legendary':1.16,'Mythic':1.18}[s.tier]||1;
  const reduction=Math.min(.9,((STAR_PCT[s.tier]||0)*s.stars)/100);
  const tr=trainingBonuses(s),hp=1+tr.hp/100,def=1+tr.defense/100;
  return roleBase*tierBase*hp*def/(1-reduction);
 }
 function trainingSummary(s){
  const t=trainingBonuses(s),parts=[];
  if(t.attack)parts.push(`⚔️ +${fmt(t.attack)}% daño`);if(t.defense)parts.push(`🛡️ +${fmt(t.defense)}% defensa`);if(t.hp)parts.push(`❤️ +${fmt(t.hp)}% HP`);if(t.critDamage)parts.push(`💥 +${fmt(t.critDamage)}% daño crítico`);if(t.critChance)parts.push(`🎯 +${fmt(t.critChance)} pp crítico`);if(t.critResist)parts.push(`🔰 +${fmt(t.critResist)} pp res. crítica`);if(t.precision)parts.push(`👁️ +${fmt(t.precision)} pp precisión`);if(t.evasion)parts.push(`💨 +${fmt(t.evasion)} pp evasión`);
  return parts.length?parts.map(x=>`<span>${x}</span>`).join(''):'<small>Sin Training configurado.</small>';
 }
 function update(){
  let total=0,valid=0,candidates=[];
  el.querySelectorAll('.rotationRow').forEach((r,i)=>{const e=estimate(slots[i]),box=r.querySelector('[data-est]');if(e){total+=e.value;valid++;box.innerHTML=`<small>DPS estimado</small><b>${Math.round(e.value).toLocaleString('es-MX')}</b><span>base ${e.base.toLocaleString('es-MX')}</span>${e.training.attack?`<em>Attack Training +${fmt(e.training.attack)}%</em>`:''}`;}else box.innerHTML='<small>Sin referencia</small><b>—</b><span>Ese rol/tier no tiene DPS base registrado.</span>';const ts=r.querySelector('[data-training-summary]');if(ts)ts.innerHTML=trainingSummary(slots[i]);if(slots[i].poke.trim())candidates.push({i,s:slots[i],score:durabilityScore(slots[i]),training:trainingBonuses(slots[i])});});
  candidates.sort((a,b)=>b.score-a.score);const best=candidates[0];
  const lure=best?`<div class="lureRecommendation"><div class="lureIcon">🛡️</div><div><span class="eyebrow">Recomendación para atraer</span><h3>${best.s.poke}</h3><p>De los Pokémon configurados, es el que tiene el <b>mejor índice estimado de aguante</b> con ${best.s.role}, ${best.s.tier}, ${best.s.stars}★${best.training.hp||best.training.defense?` y su Training defensivo (${best.training.hp?`+${fmt(best.training.hp)}% HP`:''}${best.training.hp&&best.training.defense?' · ':''}${best.training.defense?`+${fmt(best.training.defense)}% defensa`:''})`:''}. Puede ser la mejor opción para atraer mientras el resto de la rotación pega.</p><small>Recomendación comparativa, no HP real. Se consideran rol, tier, reducción por Stars, HP Training y Defense Training. Evasion y Critical Resistance se muestran, pero no se usan en el índice porque no tenemos una fórmula defensiva confirmada para convertirlos a daño recibido.</small></div></div>`:'<div class="lureRecommendation empty"><div class="lureIcon">🛡️</div><div><span class="eyebrow">Recomendación para atraer</span><p>Agrega nombres de Pokémon a la rotación y aquí te sugeriremos cuál parece resistir mejor con la configuración elegida.</p></div></div>';
  el.querySelector('#damageSummary').innerHTML=`<span class="eyebrow">Resultado de la rotación</span><div class="damageTotal"><small>DPS combinado estimado</small><strong>${Math.round(total).toLocaleString('es-MX')}</strong><span>${valid} Pokémon con referencia disponible</span></div><div class="damageSeconds"><div><small>Daño aprox. en 10 s</small><b>${Math.round(total*10).toLocaleString('es-MX')}</b></div><div><small>Daño aprox. en 30 s</small><b>${Math.round(total*30).toLocaleString('es-MX')}</b></div><div><small>Daño aprox. en 60 s</small><b>${Math.round(total*60).toLocaleString('es-MX')}</b></div></div>${lure}`;
 }
 render();
}
document.addEventListener('DOMContentLoaded',()=>{initStar();});
})();