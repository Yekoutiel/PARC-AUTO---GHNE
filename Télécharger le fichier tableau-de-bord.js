/* Extension Parc Auto GHNE : CT + 2 ans et tableau de bord */
(function () {
  'use strict';
  function plusYears(s, years) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return '';
    const [y,m,d] = s.split('-').map(Number);
    const last = new Date(Date.UTC(y+years,m,0)).getUTCDate();
    return [y+years,String(m).padStart(2,'0'),String(Math.min(d,last)).padStart(2,'0')].join('-');
  }
  function days(s) {
    if (!s) return null;
    const now = new Date(), a = Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
    return Math.round((Date.parse(s+'T00:00:00Z')-a)/86400000);
  }
  function status(n) {
    if(n===null) return ['Non renseigné',''];
    if(n<0) return ['En retard de '+(-n)+' j','bad'];
    if(n===0) return ["Aujourd’hui",'bad'];
    if(n<=60) return ['Dans '+n+' j','wn'];
    return ['Dans '+n+' j',''];
  }
  const oldRender=render;
  const button=document.createElement('button');
  button.id='t6';button.type='button';button.textContent='Tableau de bord';
  const stats=document.getElementById('t4');
  stats.parentNode.insertBefore(button,stats);
  const filter={site:'',type:'all',search:''};
  function dashboard() {
    const vs=vehs(), events=[];
    vs.forEach(v=>{
      const revision=v.rv?addD(v.rv,365):'';
      const ct=v.ctn|| (v.ctp?plusYears(v.ctp,2):'');
      events.push({v,type:'Contrôle technique',date:ct,n:days(ct)});
      events.push({v,type:'Révision',date:revision,n:days(revision)});
    });
    const known=events.filter(e=>e.n!==null), late=known.filter(e=>e.n<0), soon=known.filter(e=>e.n>=0&&e.n<=60);
    const missing=events.filter(e=>e.n===null);
    const sites=[...new Set(vs.map(v=>v.pk).filter(Boolean))].sort();
    const opts=sites.map(s=>`<option value="${esc(s)}" ${filter.site===s?'selected':''}>${esc(s)}</option>`).join('');
    const visible=events.filter(e=>(!filter.site||e.v.pk===filter.site)&&
      (filter.type==='all'||filter.type==='late'&&e.n!==null&&e.n<0||filter.type==='soon'&&e.n!==null&&e.n>=0&&e.n<=60||filter.type==='missing'&&e.n===null||filter.type==='ct'&&e.type==='Contrôle technique'||filter.type==='revision'&&e.type==='Révision')&&
      (!filter.search||(e.v.im+' '+e.v.mo+' '+e.v.ma+' '+e.v.sv).toLowerCase().includes(filter.search.toLowerCase())))
      .sort((a,b)=>(a.n===null?Infinity:a.n)-(b.n===null?Infinity:b.n));
    document.getElementById('m').innerHTML=`
      <div class="kp">
        <div class="k"><b>${vs.length}</b><span>Véhicules</span></div>
        <div class="k"><b>${late.length}</b><span>Échéances en retard</span></div>
        <div class="k"><b>${soon.length}</b><span>Échéances sous 60 jours</span></div>
        <div class="k"><b>${missing.length}</b><span>Dates non renseignées</span></div>
        <div class="k"><b>${known.filter(e=>e.n>60).length}</b><span>Échéances à plus de 60 jours</span></div>
      </div>
      <div class="card"><h3>Suivi des contrôles techniques et révisions</h3>
      <p class="st">Les révisions sont calculées à 1 an et les CT à 2 ans après la date saisie. Les échéances non renseignées sont signalées séparément.</p>
      <div class="bar">
        <label>Parking / site<select id="dash-site"><option value="">Tous les sites</option>${opts}</select></label>
        <label>Afficher<select id="dash-type">
          <option value="all">Toutes les échéances</option><option value="late">En retard</option>
          <option value="soon">Dans les 60 jours</option><option value="missing">Dates manquantes</option>
          <option value="ct">Contrôles techniques</option><option value="revision">Révisions</option>
        </select></label>
        <label>Rechercher un véhicule<input id="dash-search" placeholder="Immatriculation, modèle, service" value="${esc(filter.search)}"></label>
        <button id="dash-export">Exporter ce tableau CSV</button>
      </div></div>
      <div class="w"><table><thead><tr><th>Immatriculation</th><th>Marque</th><th>Modèle</th><th>Parking</th><th>Service</th><th>Échéance</th><th>Date prévue</th><th>Statut</th></tr></thead><tbody>
      ${visible.map(e=>{const [label,cls]=status(e.n);return `<tr><td>${esc(e.v.im)}</td><td>${esc(e.v.ma)}</td><td>${esc(e.v.mo)}</td><td>${esc(e.v.pk)}</td><td>${esc(e.v.sv)}</td><td>${esc(e.type)}</td><td>${fd(e.date)||'Non renseignée'}</td><td class="${cls}">${esc(label)}</td></tr>`}).join('')}
      </tbody></table></div><p class="st">${visible.length} échéance(s) affichée(s).</p>`;
    document.getElementById('dash-type').value=filter.type;
    document.getElementById('dash-site').addEventListener('change',e=>{filter.site=e.target.value;dashboard()});
    document.getElementById('dash-type').addEventListener('change',e=>{filter.type=e.target.value;dashboard()});
    document.getElementById('dash-search').addEventListener('change',e=>{filter.search=e.target.value;dashboard()});
    document.getElementById('dash-export').addEventListener('click',()=>{
      const rows=[['Immatriculation','Marque','Modèle','Parking','Service','Échéance','Date prévue','Statut'],...visible.map(e=>[e.v.im,e.v.ma,e.v.mo,e.v.pk,e.v.sv,e.type,e.date||'',status(e.n)[0]])];
      downloadFile('tableau-de-bord-parc-auto.csv','\ufeff'+rows.map(r=>r.map(x=>'"'+String(x??'').replace(/"/g,'""')+'"').join(';')).join('\r\n'));
    });
  }
  render=function(){
    if(tab!==6){oldRender();button.hidden=!me||!C.usr[me];button.className='';return;}
    const u=me&&C.usr[me];
    if(!u){tab=1;oldRender();button.hidden=true;return;}
    ['t1','t2','t3','t4','t5','lo','ex'].forEach(id=>document.getElementById(id).hidden=id==='t3'&&u.r!=='Admin');
    ['t1','t2','t3','t4','t5'].forEach(id=>document.getElementById(id).className='');
    document.getElementById('me').textContent=u.n+' ('+u.r+')';
    button.hidden=false;button.className='on';dashboard();
  };
  button.addEventListener('click',()=>{tab=6;ed=null;render()});
  document.addEventListener('change',function(e){
    const input=e.target;
    if(input.dataset?.f!=='ctp')return;
    const tr=input.closest('tr[data-i]');if(!tr)return;
    const id=tr.dataset.i,old=vehs().find(v=>v.id===id);
    if(!old)return;
    const next=plusYears(input.value,2);
    const previous=old.ctn||'';
    // The original listener already saved ctp; preserve manual CT override if one exists.
    if(previous && previous!==plusYears(old.ctp,2) && old.ctp!==input.value)return;
    put('veh',id,{...(C.veh[id]||{}),ctn:next});
    const dest=tr.querySelector('[data-f="ctn"]');
    if(dest){dest.value=next;dest.className=ctc(next)}
    if(previous!==next)lg(id,old.im,'Calcul automatique CT','CT à venir : '+(fd(previous)||'vide')+' → '+(fd(next)||'vide'));
  });
  render();
})();
