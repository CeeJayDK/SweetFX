const menu=document.querySelector('.project-menu');
if(menu){document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.open=false}));}
