(()=>{'use strict';
const $=id=>document.getElementById(id);
const balls=[['alliance','Alliance Ball','alliance-icon.png'],['premier','Premier Ball','premier-icon.png'],['ultra','Ultra Ball','ultra-icon.png'],['elemental','Elemental Ball','elemental-animated.gif']];
const t={es:{qty:'Cantidad',price:'Precio unitario',reached:'Límite alcanzado: 10% estimado por Ultra o Elemental Ball. No garantiza la captura.',left:'Brokes que faltan para alcanzar el 10%:',choose:'Selecciona un tier',unknown:'Máximo no confirmado; no se puede calcular la probabilidad.',mythic:'Mythic no tiene un máximo finito anunciado; no se puede calcular el avance al 10%.',estimated:'Aproximación lineal (no es el porcentaje exacto del juego).',atMax:'Máximo anunciado por el desarrollador.',waiting:'Selecciona un tier con límite confirmado.',prompt:'Escribe o selecciona un Pokémon para detectar su tier, o elige el tier manualmente.',noTier:'No se encontró un tier confirmado. Puedes elegirlo manualmente.',manual:'Tier seleccionado manualmente.',normal:'Los límites anunciados son para Shiny. Selecciona un Shiny o un tier de referencia manualmente.',initialImport:'La importación reemplaza las cantidades actuales; no las suma.'},pt:{qty:'Quantidade',price:'Preço unitário',reached:'Limite atingido: 10% estimado por Ultra ou Elemental Ball. Não garante a captura.',left:'Brokes restantes para atingir 10%:',choose:'Selecione um tier',unknown:'Limite não confirmado; não é possível calcular a chance.',mythic:'Mythic não tem limite finito anunciado; não é possível calcular o progresso até 10%.',estimated:'Aproximação linear (não é a chance exata do jogo).',atMax:'Limite anunciado pelo desenvolvedor.',waiting:'Selecione um tier com limite confirmado.',prompt:'Digite ou selecione um Pokémon para detectar seu tier, ou escolha o tier manualmente.',noTier:'Tier confirmado não encontrado. Você pode escolher manualmente.',manual:'Tier selecionado manualmente.',normal:'Os limites anunciados são para Shiny. Selecione um Shiny ou um tier de referência manualmente.',initialImport:'A importação substitui as quantidades atuais; não as soma.'}};
let lang='es';
try{if(localStorage.getItem('pka-wiki-language')==='pt-BR')lang='pt'}catch(e){}
const n=id=>Math.max(0,Number($(id).value)||0),f=x=>new Intl.NumberFormat(lang==='pt'?'pt-BR':'es-MX',{maximumFractionDigits:2}).format(x),money=x=>'$'+f(x);
const tierRows=window.PKA_HAZARD_TIERS||[];
const tierMap=new Map(tierRows.filter(p=>p['Pokémon']).map(p=>[p['Pokémon'].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),p.Tier]));
const limits={'Legendary':25000,'Ultra Rare':10000,'Super Rare':3500,'T1':1200,'T2':1000};
const tierAliases={'UR':'Ultra Rare','SR':'Super Rare','Legend':'Legendary'};
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function captureEstimate(tier,brokes){
 const target=limits[tier];
 if(!target)return {target:null,remaining:null,pct:null,chance:null};
 const progress=Math.min(1,Math.max(0,brokes)/target);
 return {target,remaining:Math.max(0,target-brokes),pct:100*progress,chance:1+9*progress};
}
function labels(){
 document.documentElement.lang=lang==='pt'?'pt-BR':'es';
 balls.forEach(([id])=>{document.querySelector('#box-'+id+' .qtylabel').textContent=t[lang].qty;document.querySelector('#box-'+id+' .pricelabel').textContent=t[lang].price});
 for(const opt of $('tier').options){const k=opt.value;opt.textContent=!k?t[lang].choose:limits[k]?k+' · '+f(limits[k]):k==='Mythic'?k+' · ∞':k+' · '+(lang==='pt'?'limite não confirmado':'sin máximo confirmado');}
 if(!$('poke').value.trim())$('tier-status').textContent=t[lang].prompt;
 calc();
}
function calc(){
 const total=balls.reduce((s,[id])=>s+n('q-'+id),0),special=n('q-alliance')+n('q-premier'),tier=$('tier').value,r=captureEstimate(tier,total),cost=balls.reduce((s,[id])=>s+n('q-'+id)*n('p-'+id),0),revenue=n('sell'),profit=revenue-cost;
 $('total').textContent=f(total);$('special').textContent=f(special);$('target').textContent=r.target?f(r.target):tier==='Mythic'?'∞':'—';$('pct').textContent=r.target?f(r.pct)+'%':'—';$('remain').textContent=r.target?f(r.remaining):'—';$('chance').textContent=r.target?f(r.chance)+'%':'—';$('chance-note').textContent=r.target?r.remaining===0?t[lang].atMax:t[lang].estimated:tier==='Mythic'?t[lang].mythic:t[lang].waiting;
 $('bar').style.width=(r.pct||0)+'%';$('progress-track').setAttribute('aria-valuenow',String(r.pct||0));$('progress-track').hidden=!r.target;
 $('message').textContent=!r.target?(tier==='Mythic'?t[lang].mythic:tier?t[lang].unknown:t[lang].waiting):r.remaining===0?t[lang].reached:t[lang].left+' '+f(r.remaining);
 $('cost').textContent=money(cost);$('revenue').textContent=money(revenue);$('profit').textContent=(profit<0?'-':'')+money(Math.abs(profit));$('roi').textContent=cost?f(profit/cost*100)+'%':'—';
}
$('balls').innerHTML=balls.map(([id,name,img])=>'<article class="ball" id="box-'+id+'"><h3><img alt="" src="assets/balls/'+img+'">'+name+'</h3><div class="ballfields"><label><span class="qtylabel">Cantidad</span><input type="number" id="q-'+id+'" min="0" step="1" value="0"></label><label><span class="pricelabel">Precio unitario</span><input type="number" id="p-'+id+'" min="0" step="any" value="'+(id==='ultra'?130:0)+'" '+(id==='ultra'?'readonly':'')+'></label></div></article>').join('');
const names=new Set([...(window.PKA_POKEMON_INDEX||[]),...tierRows.map(p=>p['Pokémon']).filter(Boolean)]);
[...names].sort((a,b)=>a.localeCompare(b)).forEach(name=>{const o=document.createElement('option');o.value=name;$('pklist').appendChild(o)});
function detectTier(){
 const name=$('poke').value.trim();if(!name){$('tier-status').textContent=t[lang].prompt;return}
 const detected=tierMap.get(norm(name)),tier=tierAliases[detected]||detected;
 if(!tier){$('tier-status').textContent=t[lang].noTier;return}
 if(!/^shiny\s/i.test(name)){$('tier').value='';$('tier-status').textContent=t[lang].normal;calc();return}
 if([...$('tier').options].some(o=>o.value===tier)){$('tier').value=tier;$('tier-status').textContent=name+' · '+tier+(lang==='pt'?' (tier editável)':' (tier editable)');calc()}
 else{$('tier').value='';$('tier-status').textContent=t[lang].noTier;calc()}
}
$('poke').addEventListener('input',detectTier);$('poke').addEventListener('change',detectTier);
$('tier').addEventListener('change',()=>{$('tier-status').textContent=t[lang].manual;calc()});
function readCount(s){const clean=String(s).trim().replace(/[.,\s]/g,'');return /^\d+$/.test(clean)?Number(clean):null}
const types={ultra:/^ultra\s*balls?$/i,premier:/^premier\s*balls?$/i,alliance:/^alliance\s*balls?$/i};
const elemental=/^(?:magu|net|sora|tale|yume|janguru|tinker|elemental|dusk|dive|nest|repeat|timer|quick|luxury|heal|love|moon|friend|level|lure|heavy|fast|sport|dream|beast|cherish)\s*balls?$/i;
function categorize(name){name=norm(name).replace(/pok[eé]\s*/g,'poke ').trim();for(const [k,re] of Object.entries(types))if(re.test(name))return k;return elemental.test(name)?'elemental':null}
function importText(){const raw=$('brokes-import').value.trim(),status=$('import-status');if(!raw){status.textContent='Pega primero un registro o un mensaje del juego.';return}const quantities={alliance:0,premier:0,ultra:0,elemental:0};let found=0,ignored=0,pokemon='';const lines=raw.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const header=lines.find(x=>/^(?:shiny\s+)?[\p{L}][\p{L}\s.'-]+\s+#\d+$/iu.test(x));if(header)pokemon=header.replace(/\s+#\d+$/,'').trim();
if(/ya has perdido\s*:/i.test(raw)){
 const body=raw.slice(raw.search(/ya has perdido\s*:/i)).replace(/^ya has perdido\s*:/i,'');
 const re=/(\d[\d.,]*)\s+([\p{L}][\p{L}\s-]*?\s+Balls?)\b/giu;
 for(const m of body.matchAll(re)){const key=categorize(m[2]),value=readCount(m[1]);if(value===null)continue;if(key){quantities[key]+=value;found++}else ignored+=value}
}else{
 for(const line of lines){const m=line.match(/^([^:]+):\s*([\d.,]+)\s*$/);if(!m)continue;const key=categorize(m[1]),value=readCount(m[2]);if(value===null)continue;if(key){quantities[key]+=value;found++}else if(norm(m[1])!=='total')ignored+=value}
}
if(!found){status.textContent='No encontré cantidades válidas de Ultra, Elemental, Premier o Alliance. Revisa el formato del texto.';return}
for(const [key,value] of Object.entries(quantities))$('q-'+key).value=value;
if(pokemon){$('poke').value=pokemon;detectTier()}
calc();status.textContent='Importadas '+found+' categorías/registros: '+Object.entries(quantities).map(([k,v])=>k+' '+f(v)).join(' · ')+(ignored?' · Ignoradas '+f(ignored)+' balls de otros tipos.':'')+(pokemon?' · Pokémon: '+pokemon+'.':' · Se conserva el Pokémon seleccionado.');
}
$('import-brokes').addEventListener('click',importText);$('clear-import').addEventListener('click',()=>{$('brokes-import').value='';$('import-status').textContent='Texto limpiado. Las cantidades calculadas se conservan.'});
document.querySelectorAll('input,select').forEach(el=>{if(el.id!=='poke')el.addEventListener('input',calc)});
$('lang').value=lang; $('import-status').textContent=t[lang].initialImport;$('lang').addEventListener('change',e=>{lang=e.target.value;labels();try{localStorage.setItem('pka-wiki-language',lang==='pt'?'pt-BR':'es')}catch(_){} });labels();
})();