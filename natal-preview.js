(() => {
  const tree = '<svg viewBox="0 0 60 90" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M30 7v6m-3-3h6M30 17 16 36h8L10 55h11L5 75h50L39 55h11L36 36h8L30 17ZM30 76v9"/><path d="m20 46 18 5M16 65l27 5" opacity=".8"/><g fill="#e9bd62" stroke="none"><circle cx="27" cy="33" r="2.8"/><circle cx="35" cy="47" r="2.8"/><circle cx="22" cy="59" r="2.8"/><circle cx="39" cy="68" r="2.8"/></g><path d="m30 3 2 5 5 .4-4 3 1 5-4-3-4 3 1-5-4-3 5-.4Z" fill="#e9bd62" stroke="none"/></svg>';
  document.querySelectorAll('main section, footer').forEach((section,i)=>{
    
    const ornament=document.createElement('div');ornament.className='natal-tree'+(i%2?' left':'');ornament.setAttribute('aria-hidden','true');ornament.innerHTML=tree;section.append(ornament); const lights=document.createElement("div"); lights.className="christmas-lights"; lights.setAttribute("aria-hidden","true"); for(let j=0;j<18;j++){const bulb=document.createElement("i");bulb.style.setProperty("--delay", ((j%5)*0.7)+"s");lights.append(bulb);} section.append(lights);
  });
  document.querySelectorAll('main .btn').forEach(button=>{
    const sparkles=document.createElement('span');sparkles.className='natal-sparkles';sparkles.setAttribute('aria-hidden','true');sparkles.innerHTML='<i>✧</i><i>✦</i><i>✧</i>';button.append(sparkles);
  });

})();
