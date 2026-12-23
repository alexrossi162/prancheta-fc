
const KEY='prancheta-br',$=document.getElementById('app');
const LIGAS=['Série A','Série B','Série C','Série D'].map(n=>[n,[]]);
// clube:cores, agrupados por reputação
const BASE=[[5,'Flamengo:rk Palmeiras:gw'],[4,'São_Paulo:wr Corinthians:wk Atlético-MG:kw Fluminense:vg Grêmio:sk Internacional:rw Cruzeiro:bw Botafogo:kw'],
[3,'Santos:wk Vasco:kw Bahia:br Athletico-PR:rk Fortaleza:rb Bragantino:wr Vitória:rk Ceará:kw Sport:rk Coritiba:gw'],
[2,'Goiás:gw Atlético-GO:rk América-MG:gk Chapecoense:gw Remo:nw Mirassol:yg Juventude:gw Cuiabá:yg Criciúma:yk Avaí:bw Vila_Nova:rw CRB:rw Novorizontino:yk Operário-PR:kw Paysandu:sw Ponte_Preta:wk Guarani:gw Náutico:rw Amazonas:yk Botafogo-SP:rw'],
[1,'Santa_Cruz:rk ABC:kw Sampaio_Corrêa:yr CSA:bw Figueirense:kw Paraná:rb Londrina:sw Brusque:yr Ituano:rk Volta_Redonda:yk Ypiranga:yg Caxias:vw Confiança:bw Botafogo-PB:kr Ferroviário:rw São_Bernardo:yk Tombense:rw Athletic:kw Manaus:gw América-RN:rw'],
[0,'Treze:kw Campinense:rk River-PI:rw Moto_Club:rk Altos:gy Brasiliense:yk Gama:gw Anápolis:rw Operário-MS:kw Costa_Rica:gw Dourados:rw Mixto:kw Luverdense:gw Rio_Branco-AC:rw São_Raimundo:sw Portuguesa:rg Joinville:rk Inter_de_Limeira:kw ASA:kw Sergipe:rw']];
const COR={r:'#c4121a',k:'#111111',w:'#ffffff',g:'#146c43',b:'#1565a8',y:'#f2d21b',n:'#0b1f4d',v:'#7a0c2e',s:'#58b7e8'};
let CLUBES,CORES;
const usar=l=>{CLUBES=LIGAS[l][1].map(c=>c[0]);CORES=LIGAS[l][1].map(c=>[c[1],c[2]])};

function escudo(i) {
  const [a, b] = CORES[i];
  const nome = CLUBES[i] || 'Clube';

  const partes = nome.split(/[\s-]+/).filter(Boolean);
  const ini = (
    partes.length > 1
      ? partes[0][0] + partes[1][0]
      : nome.slice(0, 2)
  ).toUpperCase();

  const forma = [
    'M16 1 29 6v11c0 9-5.5 14.5-13 18C8.5 31.5 3 26 3 17V6Z',
    'M16 1C7.7 1 2 6.7 2 15c0 9 6 15 14 20 8-5 14-11 14-20C30 6.7 24.3 1 16 1Z',
    'M4 3h24v15c0 8-5 13-12 17C9 31 4 26 4 18Z'
  ][i % 3];

  const detalhe = i % 3 === 0
    ? '<path d="M7 8h18M7 12h18M7 16h18" stroke="' + b + '" stroke-width="1.5" opacity=".8"/>'
    : i % 3 === 1
      ? '<circle cx="16" cy="17" r="10" fill="none" stroke="' + b + '" stroke-width="1.5" opacity=".85"/>'
      : '<path d="M8 8 24 25M24 8 8 25" stroke="' + b + '" stroke-width="1.5" opacity=".65"/>';

  return '<span class="escudo-clube" role="img" aria-label="Escudo do ' + nome + '">' +
    '<svg viewBox="0 0 32 36" aria-hidden="true">' +
    '<path d="' + forma + '" fill="' + a + '" stroke="' + b + '" stroke-width="2"/>' +
    detalhe +
    '<text x="16" y="21" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="900" fill="' + b + '" stroke="' + a + '" stroke-width=".7" paint-order="stroke">' + ini + '</text>' +
    '</svg></span>';
}

const nomeC=i=>escudo(i)+CLUBES[i];
const REP=['Municipal','Estadual','Regional','Nacional','Continental','Mundial'],FORCA=[22,33,43,53,63,71],ORC=[5e5,2e6,6e6,2e7,6e7,15e7],LUG=[3000,8000,15000,30000,45000,60000];
let DB,modo='inicio',el_=0,et=0;
const padrao=()=>BASE.flatMap(([rep,l])=>l.split(' ').map(x=>{const[n,c]=x.split(':'),nome=n.replace(/_/g,' ');return{n:nome,c1:COR[c[0]],c2:COR[c[1]],rep,tec:'Sem nome',est:'Estádio do '+nome,cap:0}})).map(t=>({...t,cap:[3000,8000,15000,30000,45000,60000][t.rep]}));
let MESTRE=null,tam=20;
const montar=n=>{const o=[...MESTRE].sort((a,b)=>b.rep-a.rep);return[0,1,2,3].map(l=>o.slice(l*n,(l+1)*n))};
try{MESTRE=JSON.parse(localStorage.getItem('prancheta-clubes'))}catch(e){}
MESTRE=MESTRE||padrao();
const salveDB=()=>{try{localStorage.setItem('prancheta-clubes',JSON.stringify(MESTRE))}catch(e){}};
const aplicar=m=>m.forEach((g,l)=>LIGAS[l][1]=g.map(t=>[t.n,t.c1,t.c2]));
const info=(l,i)=>(J&&J.info||DB)[l][i];
const elencoDB=(l,i)=>DB[l][i].el=DB[l][i].el||elencoDe(DB[l][i].rep);
const limpo=v=>v.replace(/[<>&"]/g,'').trim().slice(0,30);
const N=['Zé','Caio','Davi','Juninho','Marcão','Rafa','Nilson','Tiago','Léo','Wesley','Bruno','Duda','Renan','Igor','Vitinho','Alex'];
const S=['Silva','Souza','Lima','Rocha','Costa','Alves','Dias','Pires','Nunes','Ramos','Teles','Moura'];
const F={'4-4-2':[1,4,4,2],'4-3-3':[1,4,3,3],'3-5-2':[1,3,5,2],'5-3-2':[1,5,3,2]},POS=['GOL','DEF','MEI','ATA'];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),um=a=>a[r(0,a.length-1)];
let J=null,aba='elenco',msg='';
try{J=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(J){aplicar(J.info);usar(J.liga||0)}
const jog=(p,base)=>({n:um(N)+' '+um(S),p,f:r(base-8,base+8),i:r(17,33),e:100,t:false});
const valor=j=>Math.round(13000*Math.pow(1.095,j.f-62)*(j.i<22?1.25:j.i>32?.5:j.i>29?.75:1))*1000;
const sal=j=>Math.round(j.f*j.f*45/1000)*1000;
function elencoDe(rep){
 const base=FORCA[rep],q=[0,0,0,0];
 const el=[0,0,1,1,1,1,1,1,2,2,2,2,2,2,3,3,3,3].map(p=>{
  const n=q[p]++,titular=n<[1,4,4,2][p],j=jog(p,50);
  j.f=titular?base+r(-4,4):base-r(6,12);
  if(!titular&&n===[2,6,6,4][p]-1){j.f=r(Math.round(base*.55),Math.round(base*.75));j.i=r(17,21)}
  return j;
 });
 if(rep>3)(rep===5?[13,16]:[16]).forEach(k=>{el[k].f=rep===5?r(76,82):r(69,75);el[k].i=r(22,30)});
 return el;
}
const din=v=>'R$ '+v.toLocaleString('pt-BR');
const salve=()=>{try{localStorage.setItem(KEY,JSON.stringify(J))}catch(e){}};
function calendario(n){
 let t=[...Array(n).keys()],ida=[];
 for(let k=0;k<n-1;k++){ida.push([...Array(n/2).keys()].map(i=>k%2?[t[n-1-i],t[i]]:[t[i],t[n-1-i]]));t.splice(1,0,t.pop())}
 return ida.concat(ida.map(x=>x.map(([a,b])=>[b,a])));
}
const zera=()=>CLUBES.map(()=>({P:0,J:0,V:0,E:0,D:0,GP:0,GC:0}));
const mercado=()=>Array.from({length:8},()=>jog(r(0,3),r(34,50)));
function novo(meu,liga){
 DB=montar(tam);aplicar(DB);usar(liga);
 J={meu,liga,ano:2027,rod:0,info:JSON.parse(JSON.stringify(DB.map(g=>g.map(t=>({...t,el:undefined}))))),orc:ORC[DB[liga][meu].rep],caixa:ORC[DB[liga][meu].rep],form:'4-4-2',cal:calendario(CLUBES.length),tab:zera(),mer:mercado(),
 times:CLUBES.map((n,i)=>({n,cx:ORC[DB[liga][i].rep],el:JSON.parse(JSON.stringify(elencoDB(liga,i)))}))};
 salveDB();escalar();msg='Contrato assinado. Boa sorte, professor!';aba='elenco';
}
const melhores=(el,f)=>F[f].flatMap((q,p)=>el.filter(j=>j.p===p).sort((a,b)=>b.f*(50+b.e/2)-a.f*(50+a.e/2)).slice(0,q));
function escalar(){const el=J.times[J.meu].el,m=melhores(el,J.form);el.forEach(j=>j.t=m.includes(j))}
const forca=l=>l.reduce((s,j)=>s+j.f*(.6+j.e/250),0)/11;
function gols(a,b){let g=0;const c=Math.max(.04,Math.min(.45,.19+(a-b)/90));for(let i=0;i<7;i++)if(Math.random()<c)g++;return g}
let partida=null,timer;
const lances=(i,n,elenco,lado)=>Array.from({length:n},()=>({m:r(1,90),lado,n:um(elenco.filter(j=>j.p>0)).n,t:CLUBES[i]}));
const el=id=>document.getElementById(id);
function assistir(){
 const p=partida;let min=0;
 const caixa=i=>`<span class="time" style="background:${CORES[i][0]};color:${CORES[i][1]}">${nomeC(i)}</span>`;
 const dif=Math.max(-15,Math.min(15,(J.times[p.c].el.reduce((t,j)=>t+j.f,0)-J.times[p.v].el.reduce((t,j)=>t+j.f,0))/18));
 const tot=[0,1].map(l=>{const g=p.g.filter(x=>x.lado===l).length,no=g+r(1,4),fora=r(2,6);return{no,fora,des:r(6,16),err:r(10,30)}});
 p.o.forEach(o=>o.g.forEach(x=>x.n=um(J.times[x.lado?o.v:o.c].el.filter(j=>j.p>0)).n));
 el('liga').textContent=LIGAS[J.liga||0][0];el('jogo').style.display='grid';el('lances').textContent='';el('pular').textContent='Pular';
 const passo=()=>{
  p.g.filter(x=>x.m===min).forEach(x=>{const d=document.createElement('div');d.className='l'+x.lado;d.textContent=`⚽ ${min}' ${x.n} (${x.t})`;el('lances').prepend(d)});
  const gm=[0,1].map(l=>p.g.filter(x=>x.lado===l&&x.m<=min).length),f=v=>Math.round(v*min/90),pos=Math.round(50+dif+Math.sin(min/9)*4);
  el('relogio').textContent=min>=90?'Fim de jogo':`${min}' - ${min<=45?1:2}º tempo`;el('barra').value=min;
  el('placar').innerHTML=`${caixa(p.c)}<b>${gm[0]} x ${gm[1]}</b>${caixa(p.v)}`;
  const q=tot.map((t,l)=>({no:Math.max(gm[l],f(t.no)),fora:f(t.fora),des:f(t.des),err:f(t.err)}));
  el('stats').innerHTML=[[pos+'%','posse de bola',100-pos+'%'],[q[0].no+q[0].fora,'finalizações',q[1].no+q[1].fora],[q[0].no+'/'+q[0].fora,'no gol/fora',q[1].no+'/'+q[1].fora],[q[0].des,'desarmes',q[1].des],[q[0].err,'passes errados',q[1].err]].map(x=>x.map(y=>`<span>${y}</span>`).join('')).join('');
  el('outros').innerHTML=p.o.map(o=>{const g=o.g.filter(x=>x.m<=min).sort((a,b)=>a.m-b.m),u=g[g.length-1],n=l=>g.filter(x=>x.lado===l).length;return`<div class="${u&&min<90&&u.m>min-6?'novo':''}"><div class="lin">${caixa(o.c)}<b>${n(0)}</b><b>${n(1)}</b>${caixa(o.v)}</div><small>${u?`${u.n} ${u.m}'`:''}</small></div>`}).join('');
  if(min>=90){clearInterval(timer);el('pular').textContent='Continuar'}else min++;
 };
 el('pular').onclick=()=>{if(el('pular').textContent==='Continuar'){el('jogo').style.display='none';return}clearInterval(timer);while(el('pular').textContent!=='Continuar')passo()};
 passo();timer=setInterval(passo,220);
}
function acesso(){
 const n=J.cal.length/2+1,k=n===20?4:2,meuT=J.times[J.meu];
 const div=[0,1,2,3].map(l=>{const sq=squads(l),ids=l===J.liga?ordem():sq.map((t,i)=>[i,media(t.el)+r(-6,6)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);return ids.map(i=>({t:sq[i],m:J.info[l][i]}))});
 const novas=div.map((d,l)=>[...(l?div[l-1].slice(-k):[]),...d.slice(l?k:0,l<3?n-k:n),...(l<3?div[l+1].slice(0,k):[])]);
 const antes=J.liga;
 J.liga=novas.findIndex(d=>d.some(x=>x.t===meuT));J.meu=novas[J.liga].findIndex(x=>x.t===meuT);
 J.info=novas.map(d=>d.map(x=>x.m));J.times=novas[J.liga].map(x=>x.t);
 J.ext={};novas.forEach((d,l)=>{if(l!==J.liga)J.ext[l]=d.map(x=>x.t)});
 aplicar(J.info);usar(J.liga);J.cal=calendario(n);achados=null;vl=J.liga;vt=0;
 if(J.liga<antes)msg+=' ACESSO! Você vai jogar a '+LIGAS[J.liga][0]+'.';
 if(J.liga>antes)msg+=' Rebaixado para a '+LIGAS[J.liga][0]+'.';
}
function jogar(){
 const eu=J.times[J.meu],tit=eu.el.filter(j=>j.t);
 if(tit.length!==11){msg='Escale exatamente 11 titulares. Agora são '+tit.length+'.';return}
 if(tit.filter(j=>j.p===0).length!==1){msg='Escale exatamente 1 goleiro.';return}
 const outros=[],usados={};
 J.cal[J.rod].forEach(([c,v])=>{
  const l=i=>i===J.meu?tit:(usados[i]=melhores(J.times[i].el,esquema(i,i===c?v:c)));
  const pc=c===J.meu?0:postura(c,v),pv=v===J.meu?0:postura(v,c);
  const tat=J.tat||{};let fa=forca(l(c))+3,fb=forca(l(v)),ma=0,mb=0;
  if(c===J.meu||v===J.meu){
   const casa=c===J.meu,pior=casa?fa<fb:fb<fa;
   let atk=(tat.estilo==='Ofensivo'?4:tat.estilo==='Defensivo'?-4:tat.estilo==='Contra-ataque'&&pior?3:0)+((tat.atq==='Pelas laterais')===['4-4-2','3-5-2'].includes(J.form)?2:0);
   let adv=(tat.estilo==='Ofensivo'?4:tat.estilo==='Defensivo'?-4:0)+(tat.marc==='Pesada'?-3:tat.marc==='Leve'?2:0);
   ma=casa?atk:adv;mb=casa?adv:atk;
  }
  const a=gols(fa+ma+pc+pv,fb),b=gols(fb+mb+pc+pv,fa);
  if(c!==J.meu&&v!==J.meu)outros.push({c,v,g:[...Array(a+b)].map((_,k)=>({m:r(1,90),lado:k<a?0:1}))});
  [[c,a,b],[v,b,a]].forEach(([i,p,q])=>{const t=J.tab[i];t.J++;t.GP+=p;t.GC+=q;if(p>q){t.V++;t.P+=3}else if(p<q)t.D++;else{t.E++;t.P++}});
  if(c===J.meu||v===J.meu){
   const meuT=info(J.liga||0,J.meu),orc=J.orc||ORC[meuT.rep],renda=c===J.meu?Math.round(meuT.cap*r(50,95)/100*media(eu.el)*2):0,tv=Math.round(media(eu.el)*2)*10000,folha=eu.el.reduce((s,j)=>s+sal(j),0);
   J.caixa+=renda+tv-folha+(((c===J.meu)?a>b:b>a)?Math.round(orc*.005):0);
   partida={c,v,g:[...lances(c,a,l(c),0),...lances(v,b,l(v),1)].sort((x,y)=>x.m-y.m)};
   eu.el.forEach(completar);
   const meus=partida.g.filter(x=>(x.lado?v:c)===J.meu),pro=c===J.meu?a-b:b-a;
   tit.forEach(j=>{j.jg++;j.sn+=6+Math.sign(pro)*.7+Math.random()*1.4-.5});
   meus.forEach(x=>{const q=eu.el.find(j=>j.t&&j.n===x.n);if(q){q.g++;q.sn+=.8;const z=um(tit.filter(j=>j!==q));z.a++}});
   msg=`${CLUBES[c]} ${a} x ${b} ${CLUBES[v]}. Renda ${din(renda)}, cota de TV ${din(tv)}, salários ${din(folha)}.`;
  }
 });
 partida.o=outros;
 Object.entries(usados).forEach(([i,xi])=>J.times[i].el.forEach(j=>j.e=xi.includes(j)?Math.max(40,j.e-r(8,16)):Math.min(100,j.e+25)));
 eu.el.forEach(j=>j.e=j.t?Math.max(40,j.e-r(8,16)-((J.tat||{}).marc==='Pesada'?4:0)):Math.min(100,j.e+25));
 evoluirBase();
 if(++J.rod%4===0){J.mer=mercado();mercadoIA()}
 if(J.rod===J.cal.length){
  const pos=ordem().indexOf(J.meu)+1,premio=Math.round((CLUBES.length+1-pos)/CLUBES.length*J.orc*.25);
  J.caixa+=premio;msg+=` Fim da temporada: ${pos}º lugar${pos===1?', CAMPEÃO!':''} Prêmio de ${din(premio)}.`;
  const meuEl=J.times[J.meu].el;
  J.times[J.meu].el=meuEl.filter(j=>{if(!j.emp)return true;const[l,i]=j.emp;delete j.emp;j.t=false;squads(l)[i].el.push(j);return false});
  escalar();
  J.times.forEach(t=>t.el.forEach(j=>{j.i++;j.e=100;j.f=Math.max(40,Math.min(85,j.f+(j.i<24?r(0,5):j.i>31?-r(1,4):r(-1,1))))}));
  viraTemporada();
  Object.values(J.ext||{}).forEach(lg=>lg.forEach(t=>t.el.forEach(j=>{j.i++;j.f=Math.max(40,Math.min(85,j.f+(j.i<24?r(0,5):j.i>31?-r(1,4):r(-1,1))))})));
  acesso();
  J.ano++;J.rod=0;J.tab=zera();
 }
}
const ordem=()=>J.tab.map((_,i)=>i).sort((a,b)=>{const x=J.tab[a],y=J.tab[b];return y.P-x.P||y.V-x.V||(y.GP-y.GC)-(x.GP-x.GC)||y.GP-x.GP});
const bt=(a,t,off)=>`<button data-a="${a}" class="${off?'off':''}">${t}</button>`;
const tb=(h,l)=>`<div class="box"><table><tr>${h.map(x=>'<th>'+x+'</th>').join('')}</tr>${l.join('')}</table></div>`;
let vb=0;
const TREINO={Leve:[.5,0],Normal:[1,5000],Intensivo:[2,20000]};
function jovem(){
 const i=r(15,19),pot=r(2,10)/2,base=FORCA[J?info(J.liga||0,J.meu).rep:2],teto=Math.min(85,Math.round(base-8+pot*5)),j=jog(r(0,3),50);
 return completar(Object.assign(j,{i,pot,teto,f:Math.round(base*.4)+(i-15)*2+r(0,4),tr:'Normal'}));
}
const garantirBase=()=>{J.base=J.base||Array.from({length:6},jovem)};
function evoluirBase(){
 garantirBase();
 J.base.forEach(j=>{
  let[vel,custo]=TREINO[j.tr];
  if(custo>J.caixa){vel=.5;custo=0}
  J.caixa-=custo;
  j.x=(j.x||0)+vel*(.3+j.pot*.2)*(j.i<18?1.2:1)*(.5+Math.random());
  const sobe=Math.floor(j.x);j.x-=sobe;j.f=Math.min(j.teto,j.f+sobe);
 });
}
function viraTemporada(){
 garantirBase();J.base.forEach(j=>j.i++);
 const fora=J.base.filter(j=>j.i>19).length;
 J.base=J.base.filter(j=>j.i<=19);
 for(let k=0;k<3&&J.base.length<20;k++)J.base.push(jovem());
 msg+=' Chegaram novos garotos na base.'+(fora?` ${fora} passaram da idade e saíram.`:'');
}
function telaBase(){
 garantirBase();if(!J.base[vb])vb=0;
 const s=J.base[vb];
 const linhas=J.base.map((j,i)=>{const d=Math.round(j.f/j.teto*100);return`<tr class="${i===vb?'on':''}"><td>${POS[j.p][0]}</td><td><button data-a="vb:${i}">${j.n}</button></td><td>${j.i}</td><td>${j.l}</td><td>${j.f}</td><td><span class="en" style="--v:${d}%;background:linear-gradient(90deg,#2e7d32 var(--v),#666 var(--v))">${d}%</span></td><td title="${j.pot} de 5 estrelas" aria-label="${j.pot} de 5 estrelas"><span class="st" style="--v:${j.pot*20}%">★★★★★</span></td><td>${j.c}</td><td><select data-tr="${i}" aria-label="Treino de ${j.n}">${Object.keys(TREINO).map(t=>`<option ${t===j.tr?'selected':''}>${t}</option>`).join('')}</select></td><td>${curto(valor(j))}</td></tr>`});
 return `<div class="base"><p><b>Academia da base</b>. Vagas: ${J.base.length}/20. Caixa: ${din(J.caixa)}</p>${tb(['P','Nome','Idade','L','F','Desenvolvimento','Potencial','Car.','Treino','Valor'],linhas)}
 <p>Treino por rodada: Leve é grátis, Normal custa 5 mil e Intensivo custa 20 mil por garoto.</p>
 ${s?`<div class="row">${bt('promover','Promover '+s.n)}${bt('dispensar','Dispensar')}<input id="apelido" maxlength="20" placeholder="Apelido" aria-label="Apelido">${bt('apelido','Definir apelido')}</div>`:''}<p aria-live="polite">${msg}</p></div>`;
}
const papel=(j,el)=>{const n=el.filter(x=>x.f>j.f).length;return n<5||j.f>=80?'craque':n<11?'titular':'reserva'};
function marcar(j,el){
 const per=J.ano*10+Math.floor(J.rod/4)+.5;
 if(j.lp!==per){const k=papel(j,el);j.lp=per;
  j.av=j.f<=58&&Math.random()<{craque:.02,titular:.06,reserva:.2}[k];
  j.ae=!j.av&&k==='reserva'&&j.f<=45&&Math.random()<(j.i<22?.45:.2)}
 return j;
}
const pedida=(j,el)=>Math.round(valor(j)*(j.av?1:{craque:j.f>=80?2.8:2.2,titular:1.6,reserva:1.2}[papel(j,el)]));
const media=el=>melhores(el,'4-4-2').reduce((t,j)=>t+j.f,0)/11;
const esquema=(i,o)=>{const d=media(J.times[i].el)-media(J.times[o].el);return d<-4?'5-3-2':d>4?'4-3-3':i%3===0?'3-5-2':'4-4-2'};
const postura=(i,o)=>{const f=esquema(i,o);return f==='5-3-2'?-3:f==='4-3-3'?2:0};
function mercadoIA(){
 const ia=J.times.map((t,i)=>i).filter(i=>i!==J.meu),feitos=[];
 ia.forEach(i=>{const t=J.times[i];t.cx=(t.cx??20000000)+Math.round(media(t.el)*60000)});
 ia.sort(()=>Math.random()-.5).forEach(i=>{
  if(feitos.length>=2)return;
  const t=J.times[i],pos=r(1,3),pior=t.el.filter(j=>j.p===pos).sort((a,b)=>a.f-b.f)[0];if(!pior)return;
  for(const k of ia){
   const o=J.times[k];if(k===i||o.el.length<=15)continue;
   const alvo=o.el.find(j=>marcar(j,o.el).av&&j.p===pos&&j.f>pior.f+3&&valor(j)<=t.cx);
   if(alvo){t.cx-=valor(alvo);o.cx+=valor(alvo);o.el.splice(o.el.indexOf(alvo),1);alvo.av=false;t.el.push(alvo);feitos.push(`${t.n} contratou ${alvo.n} (${o.n})`);break}
  }
 });
 if(feitos.length)msg+=' Mercado: '+feitos.join('; ')+'.';
}
const semFiltro=()=>({av:false,ae:false,nome:'',pos:'',lado:'',car:'',fmin:1,fmax:99,imin:15,imax:45,valor:''});
let fl=semFiltro(),achados=null;
function procurar(){
 const lista=[];
 LIGAS.forEach((g,l)=>squads(l).forEach((t,ti)=>{if(l===(J.liga||0)&&ti===J.meu)return;t.el.forEach((j,i)=>lista.push({j:marcar(completar(j),t.el),p:pedida(j,t.el),l,ti,i,time:t.n}))}));
 J.mer.forEach((j,i)=>lista.push({j:completar(j),i,time:'Sem clube'}));
 const n=fl.nome.trim().toLowerCase();
 achados=lista.filter(({j,l})=>(!(fl.av||fl.ae)||(l!=null&&((fl.av&&j.av)||(fl.ae&&j.ae))))&&j.n.toLowerCase().includes(n)&&(fl.pos===''||j.p===+fl.pos)&&(!fl.lado||j.l===fl.lado)&&(!fl.car||j.c.split('/').includes(fl.car))&&j.f>=+fl.fmin&&j.f<=+fl.fmax&&j.i>=+fl.imin&&j.i<=+fl.imax&&(!fl.valor||valor(j)<=+fl.valor)).sort((a,b)=>b.j.f-a.j.f);
}
function telaProcura(){
 const campo=(k,n,tipo)=>`<label>${n}<input data-f="${k}" type="${tipo}" value="${fl[k]}"></label>`;
 const sel=(k,n,ops)=>`<label>${n}<select data-f="${k}">${[['','Qualquer'],...ops].map(([v,t])=>`<option value="${v}" ${String(fl[k])===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
 const cars=[...new Set(CAR.join('/').split('/'))].sort().map(c=>[c,c]);
 const res=achados||[];
 return `<div class="base"><div class="filtros">${campo('nome','Nome','text')}${sel('pos','Posição',POS.map((x,i)=>[i,x]))}${sel('lado','Lado',[['D','Direito'],['E','Esquerdo']])}${sel('car','Característica',cars)}${campo('fmin','Força mínima','number')}${campo('fmax','Força máxima','number')}${campo('imin','Idade mínima','number')}${campo('imax','Idade máxima','number')}${sel('valor','Valor até',[[3000000,'3 milhões'],[8000000,'8 milhões'],[15000000,'15 milhões'],[30000000,'30 milhões'],[70000000,'70 milhões']])}</div>
 <div class="row">${bt('lista:ae',(fl.ae?'✅':'⬜')+' Por empréstimo')}${bt('lista:av',(fl.av?'✅':'⬜')+' À venda')}</div>
 <div class="row">${bt('limpar','Resetar filtros')}${bt('procurar','🔎 Procurar')}</div><p aria-live="polite">${achados?res.length+' jogadores encontrados'+(res.length>60?', mostrando os 60 mais fortes':'')+'.':'Escolha os filtros e toque em Procurar.'} Caixa: ${din(J.caixa)}. ${msg}</p>
 ${tb(['P','Nome','Time','L','F','Idade','Car.','Valor','Situação',''],res.slice(0,60).map((x,k)=>`<tr><td>${POS[x.j.p][0]}</td><td>${x.j.n}</td><td>${x.time}</td><td>${x.j.l}</td><td>${x.j.f}</td><td>${x.j.i}</td><td>${x.j.c}</td><td>${curto(x.p||valor(x.j))}</td><td>${x.l==null?'Sem clube':x.j.av?'À venda':x.j.ae?'Empréstimo':'-'}</td><td>${bt('ver:'+k,x.l==null?'Comprar':'Negociar')}</td></tr>`))}</div>`;
}
let esc=0,aberto=false,vl=0,vt=0,vj=0;
function squads(l){
 if(l===(J.liga||0))return J.times;
 J.ext=J.ext||{};
 return J.ext[l]=J.ext[l]||LIGAS[l][1].map((c,i)=>({n:c[0],el:JSON.parse(JSON.stringify(elencoDB(l,i)))}));
}
function negociar(tipo){
 const t=squads(vl)[vt],j=t.el[vj],meu=J.times[J.meu].el;
 if(!j)return;
 if(t.el.length<=14||(j.p===0&&t.el.filter(x=>x.p===0).length<2)){msg=t.n+' não libera: o elenco está curto.';return}
 if(j.emp){msg='Esse jogador está emprestado.';return}
 marcar(j,t.el);
 let preco=pedida(j,t.el);
 if(j.f>media(meu)+12&&!j.ae){msg=j.n+' não quer jogar em um elenco tão abaixo do nível dele.';return}
 if(tipo==='emp'){
  preco=Math.round(valor(j)*.15);
  if(meu.filter(x=>x.emp).length>=3){msg='Limite de 3 empréstimos.';return}
  if(!j.ae){msg=t.n+' não quer emprestar '+j.n+'.';return}
 }
 if(tipo==='oferta'){
  preco=Math.round(+document.getElementById('valor').value);
  if(!(preco>0)){msg='Digite o valor da oferta.';return}
 }
 if(preco>J.caixa){msg='Caixa insuficiente.';return}
 if(tipo==='oferta'){const min=pedida(j,t.el);if(!(preco>=min||(preco>=min*.9&&Math.random()<.5))){msg=t.n+' recusou a proposta por '+j.n+(preco>=min*.6?'. Pede perto de '+din(min)+'.':' sem negociar.');return}}
 J.caixa-=preco;t.el.splice(vj,1);j.t=false;
 if(tipo==='emp')j.emp=[vl,vt];
 delete j.av;delete j.ae;delete j.lp;meu.push(j);vj=0;
 msg=`${j.n} ${tipo==='emp'?'chegou por empréstimo até o fim da temporada':'foi contratado'} por ${din(preco)}.`;
}
function telaTimes(){
 const meuL=J.liga||0;
 if(vl===meuL&&vt===J.meu)vt=(vt+1)%LIGAS[vl][1].length;
 const sq=squads(vl),t=sq[vt];t.el.forEach(x=>marcar(completar(x),t.el));
 if(!t.el[vj])vj=0;
 const j=t.el[vj];
 const arvore=LIGAS.map((g,l)=>{usar(l);return`<details ${l===vl?'open':''}><summary>${g[0]}</summary>${g[1].map((c,i)=>l===meuL&&i===J.meu?'':bt('vt:'+l+':'+i,nomeC(i),!(l===vl&&i===vt))).join('')}</details>`}).join('');
 usar(vl);const cab=nomeC(vt),pos=vl===meuL?`, ${ordem().indexOf(vt)+1}º na tabela`:'';usar(meuL);
 return `<div class="times"><div>${arvore}</div><div style="min-width:0"><p><b>${cab}</b><br>${LIGAS[vl][0]}${pos}. Valor do elenco: ${curto(t.el.reduce((a,x)=>a+valor(x),0))}</p>
 <p><b>${j.n}</b>: força ${j.f}, ${j.i} anos, ${j.c}, gols ${j.g}.${j.av?' <b>À venda.</b>':j.ae?' <b>Disponível para empréstimo.</b>':''} Passe ${din(valor(j))}, salário ${din(sal(j))}.</p>
 <div class="row">${bt('neg:emp','Empréstimo ('+curto(valor(j)*.15)+')')}${bt('neg:compra','Comprar ('+curto(pedida(j,t.el))+')')}<input id="valor" type="number" min="0" step="10000" value="${valor(j)}" aria-label="Valor da oferta em reais">${bt('neg:oferta','Fazer oferta')}</div>
 <p aria-live="polite">Seu caixa: ${din(J.caixa)}. ${msg}</p>
 ${tb(['P','Nome','L','F','Salário','Valor','Car.','G','Idade'],t.el.map((x,i)=>[x,i]).sort((a,b)=>a[0].p-b[0].p).map(([x,i])=>`<tr class="${i===vj?'on':''}"><td>${POS[x.p][0]}</td><td><button data-a="vj:${i}">${x.n}</button></td><td>${x.l}</td><td>${x.f}</td><td>${curto(sal(x))}</td><td>${curto(valor(x))}</td><td>${x.c}</td><td>${x.g}</td><td>${x.i}</td></tr>`))}</div></div>`;
}
const OP={estilo:['Equilibrado','Ofensivo','Defensivo','Contra-ataque'],marc:['Normal','Leve','Pesada'],atq:['Pelo meio','Pelas laterais']};
const busto=(a,b)=>`<svg viewBox="0 0 38 44" aria-hidden="true"><circle cx="19" cy="9" r="8" fill="#d9a47a" stroke="#3a2418"/><path d="M11 7Q19-3 27 7Q19 3 11 7Z" fill="#3a2418"/><path d="M11 17L2 23l4 9 4-2v13h18V30l4 2 4-9-9-6q-8 6-16 0Z" fill="${a}" stroke="#000"/><path d="M14 21h3v21h-3zM21 21h3v21h-3z" fill="${b}"/></svg>`;
function escalacao(){
 const el=J.times[J.meu].el,[a,b]=CORES[J.meu],tat=J.tat||{};
 const um1=([j,i])=>`<button class="jg" data-a="tit:${i}">${busto(...(j.p?[a,b]:['#333','#555']))}${j.n}<br>${POS[j.p]} F:${j.f} E:${j.e}</button>`;
 const l=el.map((j,i)=>[j,i]),[c,v]=J.cal[J.rod].find(x=>x.includes(J.meu));
 const sel=(k,n)=>`<label>${n}<select data-t="${k}">${OP[k].map(o=>`<option ${tat[k]===o?'selected':''}>${o}</option>`).join('')}</select></label>`;
 return `<div id="esc" role="dialog" aria-label="Escalação"><div><div id="campo">${[3,2,1,0].map(p=>`<div class="linha">${l.filter(([j])=>j.t&&j.p===p).map(um1).join('')}</div>`).join('')}</div>
 <div><div id="banco"><h3>Banco de reservas (toque para trocar)</h3>${l.filter(([j])=>!j.t).map(um1).join('')}</div>
 <p style="color:#fff">Adversário: ${CLUBES[c===J.meu?v:c]}. Titulares: ${el.filter(j=>j.t).length}/11. ${msg}</p>
 <div class="tat"><label>Formação<select id="form">${Object.keys(F).map(f=>`<option ${f===J.form?'selected':''}>${f}</option>`).join('')}</select></label>${sel('estilo','Estilo de jogo')}${sel('marc','Marcação')}${sel('atq','Concentrar ataques')}</div>
 <div class="tat">${bt('auto','Seleção automática')}${bt('fechar','Voltar ao time')}${bt('jogar','Jogar')}</div></div></div></div>`;
}
const CAR=['Col/DPe','Col/SGo','Des/Cab','Des/Mar','Mar/Pas','Arm/Vel','Cru/Pas','Fin/Vel','Cab/Fin','Dri/Pas'];
function completar(j){if(j.l)return j;const c=[[0,1],[2,3,6],[4,5,9],[7,8,9]][j.p];return Object.assign(j,{l:Math.random()<.7?'D':'E',c:CAR[um(c)],g:0,a:0,jg:0,sn:0})}
const curto=v=>v>=1e6?(v/1e6).toFixed(1).replace('.',',')+'M':Math.round(v/1000)+' mil';
function telaEditor(){
 const t=DB[el_][et],el=elencoDB(el_,et);
 const inp=(k,n,tipo='text')=>`<label>${n}<br><input data-time="${k}" type="${tipo}" value="${t[k]}"></label>`;
 const cel=(i,k,v,tipo='text')=>`<input data-ed="${i}:${k}" type="${tipo}" value="${v}" aria-label="${k}">`;
 const op=(i,k,v,l)=>`<select data-ed="${i}:${k}" aria-label="${k}">${l.map(([a,b])=>`<option value="${a}" ${String(v)===String(a)?'selected':''}>${b}</option>`).join('')}</select>`;
 return `<div class="base ed"><div class="row">${bt('modo:inicio','Início')}<select data-time="liga" aria-label="Liga">${LIGAS.map((g,l)=>`<option value="${l}" ${l===el_?'selected':''}>${g[0]}</option>`).join('')}</select><select data-time="time" aria-label="Time">${DB[el_].map((x,i)=>`<option value="${i}" ${i===et?'selected':''}>${x.n}</option>`).join('')}</select></div>
 <div class="row">${inp('n','Nome')}${inp('tec','Técnico')}${inp('est','Estádio')}${inp('cap','Capacidade','number')}<label>Reputação<br><select data-time="rep">${REP.map((x,i)=>`<option value="${i}" ${i===t.rep?'selected':''}>${x}</option>`).join('')}</select></label>${inp('c1','Cor de fundo','color')}${inp('c2','Cor do texto','color')}</div>
 <p>Orçamento inicial: <b>${din(ORC[t.rep])}</b>. Titulares gerados com força perto de ${FORCA[t.rep]}. Mudar a reputação gera um elenco novo. As alterações são salvas na hora e valem para o próximo novo jogo.</p>
 <div class="row">${bt('add','Adicionar jogador')}${bt('gerar','Criar elenco aleatório')}</div><p>${msg}</p>
 ${tb(['Nome','Posição','Idade','Força','Lado','Carac.','Valor',''],el.map((j,i)=>{completar(j);return`<tr><td>${cel(i,'n',j.n)}</td><td>${op(i,'p',j.p,POS.map((x,k)=>[k,x]))}</td><td>${cel(i,'i',j.i,'number')}</td><td>${cel(i,'f',j.f,'number')}</td><td>${op(i,'l',j.l,[['D','D'],['E','E']])}</td><td>${op(i,'c',j.c,CAR.map(c=>[c,c]))}</td><td>${curto(valor(j))}</td><td>${bt('del:'+i,'Excluir')}</td></tr>`}))}</div>`;
}
function editar(d,v){
 if(d.ed){const[i,k]=d.ed.split(':'),j=DB[el_][et].el[+i];
  if(k==='n')j.n=limpo(v)||j.n;else if(k==='l'||k==='c')j[k]=v;
  else j[k]=k==='p'?+v:Math.max(k==='i'?15:1,Math.min(k==='i'?45:85,Math.round(+v)||1));
 }else{const k=d.time,t=DB[el_][et];
  if(k==='liga'){el_=+v;et=0}else if(k==='time')et=+v;
  else if(k==='rep'){t.rep=+v;t.cap=LUG[+v];t.el=elencoDe(+v);DB=montar(20);aplicar(DB);el_=DB.findIndex(g=>g.includes(t));et=DB[el_].indexOf(t)}
  else if(k==='cap')t.cap=Math.max(500,Math.min(100000,+v||500));
  else if(k[0]==='c')t[k]=v;else t[k]=limpo(v)||t[k];
 }
 msg='';salveDB();tela();
}
function tela(){
 const root=document.documentElement;
 root.style.setProperty('--clube',J?`color-mix(in srgb,${CORES[J.meu][0]} 70%,#000)`:'#146c43');
 if(modo==='inicio'){$.innerHTML=`<div class="inicio"><h2>⚽ Prancheta FC</h2><div class="row">${bt('modo:novo','⚽ Novo jogo')}${J?bt('modo:jogo','💾 Jogo salvo'):'<button disabled>💾 Sem jogo salvo</button>'}${bt('modo:editor','📝 Editor')}</div></div>`;return}
 if(modo==='editor'){$.innerHTML=telaEditor();return}
 if(modo==='novo'||!J){DB=montar(tam);aplicar(DB);$.innerHTML=bt('modo:inicio','Voltar')+'<p>Times por divisão:</p><div class="row">'+[10,20].map(n=>bt('tam:'+n,(n===tam?'✅ ':'')+n+' times')).join('')+'</div>'+(J?'<p>Escolher um clube substitui o jogo salvo.</p>':'<p>Escolha o seu clube.</p>')+LIGAS.map((g,l)=>{usar(l);return`<h3>${g[0]}</h3><div class="row">${g[1].map((c,i)=>bt('novo:'+i+':'+l,nomeC(i)+' ('+curto(ORC[DB[l][i].rep])+')')).join('')}</div>`}).join('');if(J){aplicar(J.info);usar(J.liga)}return}
 const eu=J.times[J.meu],[c,v]=J.cal[J.rod].find(x=>x.includes(J.meu)),t=J.tab[J.meu];
 eu.el.forEach(completar);J.mer.forEach(completar);
 if(!eu.el[esc])esc=0;
 const s=eu.el[esc],dir=t.J?Math.max(10,100-Math.round(ordem().indexOf(J.meu)*90/CLUBES.length)):100,tor=t.J?Math.round(30+70*t.P/(3*t.J)):100;
 const med=(n,x)=>`<p>${n}</p><div class="med" style="--v:${x}%">${x}%</div>`;
 const nota=j=>j.jg?(j.sn/j.jg).toFixed(2).replace('.',','):'--';
 const menu='<nav id="menu" style="margin:0;gap:0">'+[['elenco','👥','Elenco'],['agenda','📅','Agenda'],['tabela','🏆','Tabela'],['times','👕','Times'],['base','🌱','Jogadores da base'],['mercado','🔎','Procura'],['opcoes','⚙️','Opções']].map(([k,i,n])=>`<button data-a="aba:${k}" class="${aba===k?'sel':''}"><i>${i}</i>${n}</button>`).join('')+`<b style="padding:0 12px">${J.ano}, rodada ${J.rod+1}/${J.cal.length}</b></nav>`;
 const lado=`<aside id="lado"><p><b style="font-size:1.2rem">${escudo(J.meu)}${eu.n}</b></p><p>👔 ${info(J.liga||0,J.meu).tec}<br>${REP[info(J.liga||0,J.meu).rep]}, ${info(J.liga||0,J.meu).est}</p><p>💰 ${din(J.caixa)}</p>${med('Confiança da diretoria',dir)}${med('Confiança da torcida',tor)}
 <p class="faixa">Próximo jogo: ${c===J.meu?'em casa':'fora'}</p><p>${nomeC(c===J.meu?v:c)}</p>
 ${bt('abrir','⚽ Escalar time')}<p aria-live="polite">${msg}</p>
 <div class="ficha"><div class="faixa">${s.n} (F ${s.f})</div><p>${['Goleiro','Defensor','Meia','Atacante'][s.p]}, ${s.i} anos</p><p>Valor: ${din(valor(s))}<br>Salário: ${din(sal(s))}</p><p>Jogos ${s.jg}, gols ${s.g}, assistências ${s.a}, nota ${nota(s)}</p>${bt('tit:'+esc,s.t?'Tirar do time':'Colocar no time')} ${bt('vender:'+esc,'Vender')}</div></aside>`;
 let h;
 if(aba==='base')h=telaBase();
 else if(aba==='times')h=telaTimes();
 else if(aba==='tabela')h=tb(['Clube','P','J','V','E','D','SG'],ordem().map((i,k)=>{const t=J.tab[i];return`<tr class="${i===J.meu?'on':''}"><td>${k+1}. ${nomeC(i)}</td><td><b>${t.P}</b></td><td>${t.J}</td><td>${t.V}</td><td>${t.E}</td><td>${t.D}</td><td>${t.GP-t.GC}</td></tr>`}));
 else if(aba==='mercado')h=telaProcura();
 else if(aba==='agenda')h=tb(['Rodada','Jogo'],J.cal.map((x,k)=>{const[a,b]=x.find(y=>y.includes(J.meu));return`<tr class="${k===J.rod?'on':''}"><td>${k+1}</td><td>${nomeC(a)} x ${nomeC(b)}</td></tr>`}));
 else if(aba==='opcoes')h='<div style="padding:10px">'+bt('modo:inicio','Menu inicial')+' '+bt('sair','Abandonar carreira')+'</div>';
 else h=tb(['P','','Nome','L','F','Energia','Salário','Passe','G','Car.','Idade','J','A','NM'],eu.el.map((j,i)=>[j,i]).sort((x,y)=>x[0].p-y[0].p).map(([j,i])=>`<tr class="${i===esc?'on':''}"><td>${POS[j.p]}</td><td>${j.t?'✅':''}</td><td><button data-a="sel:${i}">${j.f>=68?'⭐ ':''}${j.n}</button></td><td>${j.l}</td><td>${j.f}</td><td><span class="en" style="--v:${j.e}%">${j.e}%</span></td><td>${curto(sal(j))}</td><td>${curto(valor(j))}</td><td>${j.g}</td><td>${j.c}</td><td>${j.i}</td><td>${j.jg}</td><td>${j.a}</td><td>${nota(j)}</td></tr>`));
 $.innerHTML=menu+'<div id="tudo">'+lado+'<section id="centro">'+h+'</section></div>'+(aberto?escalacao():'');
}
let conf='';
$.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const [a,x]=b.dataset.a.split(':'),el=J&&J.times[J.meu].el,i=+x;
 if(a==='tam')tam=+x;
 if(a==='modo'){modo=x;msg='';if(x==='jogo'&&J){aplicar(J.info);usar(J.liga||0)}if(x==='editor'){DB=montar(20);aplicar(DB);el_=et=0}}
 if(a==='add'||a==='del'||a==='gerar'){const t=DB[el_][et];
  if(a==='gerar')t.el=elencoDe(t.rep);
  else if(a==='add'){if(t.el.length<30)t.el.push(jog(2,FORCA[t.rep]));else msg='Máximo de 30 jogadores.'}
  else if(t.el.length>14&&!(t.el[i].p===0&&t.el.filter(j=>j.p===0).length<2))t.el.splice(i,1);else msg='Mínimo de 14 jogadores e 1 goleiro.';
  salveDB()}
 if(a==='novo'&&J&&conf!==b.dataset.a){conf=b.dataset.a;b.textContent='Toque de novo para substituir o jogo salvo';return}
 if(a==='novo')modo='jogo';
 if(a==='novo')novo(i,+b.dataset.a.split(':')[2]);
 if(a==='jogar'){partida=null;jogar();if(partida)aberto=false}
 if(a==='auto')escalar();
 if(a==='aba')aba=x;
 if(a==='sel')esc=i;
 if(a==='procurar'){msg='';procurar()}
 if(a==='lista'){fl[x]=!fl[x];msg='';procurar()}
 if(a==='limpar'){fl=semFiltro();achados=null;msg=''}
 if(a==='ver'){const x=achados[i];
  if(x.l==null){const k=J.mer.indexOf(x.j),j=x.j;
   if(k<0)msg='Esse jogador não está mais disponível.';
   else if(J.caixa<valor(j))msg='Caixa insuficiente.';
   else{J.caixa-=valor(j);el.push(j);J.mer.splice(k,1);msg=j.n+' contratado.';procurar()}
  }else{vl=x.l;vt=x.ti;vj=Math.max(0,squads(vl)[vt].el.findIndex(j=>j.n===x.j.n&&j.f===x.j.f));aba='times';msg=''}
 }
 if(a==='aba'&&x==='mercado')achados=null;
 if(a==='vb'){vb=i;msg=''}
 if(a==='promover'){const j=J.base.splice(vb,1)[0];delete j.tr;delete j.x;el.push(j);vb=0;msg=j.n+' subiu para o time principal.'}
 if(a==='dispensar'){const j=J.base.splice(vb,1)[0];vb=0;msg=j.n+' foi dispensado.'}
 if(a==='apelido'){const n=document.getElementById('apelido').value.replace(/[<>&"]/g,'').trim();if(n){J.base[vb].n=n;msg='Apelido definido.'}else msg='Digite um apelido.'}
 if(a==='vt'){vl=i;vt=+b.dataset.a.split(':')[2];vj=0;msg=''}
 if(a==='vj'){vj=i;msg=''}
 if(a==='neg')negociar(x);
 if(a==='abrir'){aberto=true;msg=''}
 if(a==='fechar')aberto=false;
 if(a==='tit')el[i].t=!el[i].t;
 if(a==='vender'&&el[i].emp)msg='Não dá para vender um jogador emprestado.';
 else if(a==='vender'){
  if(el.length<=14||(el[i].p===0&&el.filter(j=>j.p===0).length<2))msg='Elenco mínimo: 14 jogadores e 1 goleiro.';
  else{J.caixa+=Math.round(valor(el[i])*.8);msg=el[i].n+' vendido.';el.splice(i,1)}
 }
 if(a==='comprar'){
  const j=J.mer[i];
  if(J.caixa<valor(j))msg='Caixa insuficiente.';
  else{J.caixa-=valor(j);el.push(j);J.mer.splice(i,1);msg=j.n+' contratado.'}
 }
 if(a==='sair'){if(conf){J=null;conf='';modo='inicio';try{localStorage.removeItem(KEY)}catch(e){}}else{conf=1;b.textContent='Toque de novo para apagar';return}}else conf='';
 if(J&&modo==='jogo')salve();tela();
 if(a==='jogar'&&partida)assistir();
};
$.onchange=e=>{const d=e.target.dataset||{};if(d.ed||d.time){editar(d,e.target.value);return}const g=e.target.dataset&&e.target.dataset.f;if(g){fl[g]=e.target.value;return}const q=e.target.dataset&&e.target.dataset.tr;if(q!=null){J.base[+q].tr=e.target.value;salve();return}const k=e.target.dataset&&e.target.dataset.t;if(k){J.tat={...J.tat,[k]:e.target.value};salve();return}if(e.target.id==='form'){J.form=e.target.value;escalar();salve();tela()}};
tela();
