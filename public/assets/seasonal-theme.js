(()=>{
  const now=new Date(), month=now.getMonth()+1, day=now.getDate();
  const theme=(month===12&&day>=12)||(month===1&&day<=18)?'christmas':month===10?'halloween':null;
  if(!theme)return;
  document.documentElement.classList.add('theme-'+theme);
  const link=document.createElement('link');
  link.rel='stylesheet';
  link.href='/assets/'+theme+'-theme.css?v='+(theme==='christmas'?'20261208-final':'2026-10-06-1');
  link.dataset.seasonalTheme=theme;
  document.head.appendChild(link);
})();
