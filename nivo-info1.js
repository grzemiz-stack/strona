(()=>{
const host=location.hostname.replace(/^www\./,''),en=host==='agentro.pl'&&document.documentElement.lang.startsWith('en');
const [url,detail,color]=({
'sar-bud.eu':['/prywatnosc.html','Mapa pobiera dane z OpenStreetMap dopiero po jej włączeniu.','#844018'],
'nivostudio.pl':['/polityka-prywatnosci.html','Nie używamy cookies do reklam ani analityki.','#303049'],
'laweta24koscian.pl':['/prywatnosc/','Logowanie do panelu wymaga pliku cookie sesji.','#145885'],
'drukowelove.pl':['/polityka-prywatnosci.html','Sklep używa cookies do obsługi sesji i pamięci karty do przechowywania koszyka.','#703c4f'],
'agentro.pl':en?['/en/privacy-policy/','A cookie remembers your language for one year.','#145c62']:['/polityka-prywatnosci/','Plik cookie zapamiętuje język strony na rok.','#145c62'],
'dwlink.pl':['/polityka-prywatnosci/','WordPress może zapisać w tej karcie wynik testu obsługi emoji.','#193859'],
'avantico.pl':['/polityka-prywatnosci/','WordPress może zapisać w tej karcie wynik testu obsługi emoji.','#333']
})[host]||[];
const key='nivo-notice-v1';
if(!url||document.getElementById(key))return;
try{if(sessionStorage.getItem(key)==='1')return}catch{}
const box=document.createElement('div');box.id=key;
box.style.cssText='position:fixed;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + '+(host==='laweta24koscian.pl'?84:12)+'px);width:min(390px,calc(100vw - 24px));z-index:90';
const root=box.attachShadow({mode:'open'});
root.innerHTML='<style>section{font:14px/1.4 system-ui;text-align:left;background:#fff;color:#182635;border:1px solid #d5dce1;box-shadow:0 4px 24px #0002;border-radius:14px;padding:14px 16px;max-height:36vh;overflow:auto}b{font-size:15px}p{margin:4px 0 9px}div{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between}a{color:'+color+';text-underline-offset:3px}button{background:'+color+';color:white;font:600 14px system-ui;border:none;border-radius:8px;cursor:pointer;padding:11px 15px;min-height:44px}:focus-visible{outline:3px solid #e78c00;outline-offset:2px}</style><section aria-labelledby="t"><b id="t">'+(en?'Cookies & privacy':'Prywatność i cookies')+'</b><p>'+detail+' '+(en?'This tab remembers when you dismiss this notice.':'Zamknięcie komunikatu zapamiętamy na czas sesji tej karty.')+'</p><div><a href="'+url+'">'+(en?'Privacy policy':'Polityka prywatności')+'</a><button type="button">'+(en?'Got it':'OK, rozumiem')+'</button></div></section>';
root.querySelector('button').onclick=()=>{try{sessionStorage.setItem(key,'1')}catch{}box.remove()};
document.body.append(box);
})();
