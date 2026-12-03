const btn=(label,onclick,className='')=>el('button',{
  type:'button',
  onclick:(e)=>{
    // Si on clique sur un bouton normal, on désarme le bouton de confirmation
    if(armed && !className.includes('due')) armed='';
    onclick(e);
  },
  className
},label);