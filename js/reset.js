(function(){var b=document.getElementById('reset-theme');if(!b)return;
b.addEventListener('click',function(){try{localStorage.removeItem('theme');localStorage.removeItem('perso');}catch(e){}
document.documentElement.removeAttribute('data-theme');var m=document.getElementById('reset-ok');if(m)m.hidden=false;
if(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.setAttribute('data-theme','light');}});})();
