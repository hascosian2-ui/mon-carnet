 const search=field('search','Chercher un client',{type:'search', value: searchValue});
 const list=el('div',{style:'display:flex;flex-direction:column;gap:8px'});
 const fill=()=>{
   list.textContent='';
   [...data.clients].sort((a,b)=>(!!late(b))-(!!late(a))||bal(b)-bal(a)).filter(c=>(c.name+' '+c.area).toLowerCase().includes(searchValue.toLowerCase())).forEach(c=>list.append(el('button',{className:'client',onclick:()=>go('credits',c.id)},el('span',{},...(c.photo?[el('img',{src:c.photo,alt:'',className:'mini'})]:[]),c.name+(c.area?' · '+c.area:'')+(late(c)?' · en retard':'')),el('span',{className:'amt '+(bal(c)>0?'due':'ok')},bal(c)>0?money(bal(c)):'Soldé'))))
 };
 search.oninput=()=>{ searchValue = search.value; fill(); };
 fill();
 app.append(search,list);