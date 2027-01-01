/* The same menu on every page other than the home page and the mentor desk. */
(function(){
'use strict';
var L=[['./','Home','முகப்பு'],['./#programmes','Programmes','திட்டங்கள்'],['fit.html','Find my programme','என் திட்டத்தைக் கண்டுபிடி'],['test.html','Free test','இலவச டெஸ்ட்'],['scorecard.html','Scorecard analysis','ஸ்கோர்கார்டு பகுப்பாய்வு'],['rank.html','Rank predictor','ரேங்க் கணிப்பு'],['./#exams','Exam calendar','தேர்வு நாட்காட்டி'],['./#students','Student Corner','மாணவர் பகுதி'],['progress.html','My progress','என் முன்னேற்றம்'],['plan.html','My study plan','என் படிப்புத் திட்டம்']];
function start(){
 var hdr=document.querySelector('header.top'),bar=hdr&&hdr.querySelector('.in'),back=hdr&&hdr.querySelector('.back');if(!bar)return;
 var host=back&&back.parentNode!==bar?back.parentNode:null;
 if(!host){host=document.createElement('span');host.style.cssText='display:flex;gap:10px;align-items:center;flex:none';if(back){bar.insertBefore(host,back);host.appendChild(back)}else bar.appendChild(host)}
 var st=document.createElement('style');
 st.textContent='header.top{position:relative}#menuBtn{display:inline-flex;align-items:center;gap:6px;background:none;border:1px solid #ffffff66;color:#fff;border-radius:20px;padding:5px 12px;min-height:40px;font:600 14px Inter,"Noto Sans Tamil",sans-serif;cursor:pointer;white-space:nowrap}'+
 '#siteMenu{display:none;position:absolute;left:0;right:0;top:100%;z-index:40;background:var(--navy,#0b2a5b);padding:2px 18px 12px;box-shadow:0 14px 24px #0006;border-radius:0 0 14px 14px}#siteMenu.open{display:block}'+
 '#siteMenu div{max-width:1100px;margin:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));column-gap:24px}'+
 '#siteMenu a{display:flex;align-items:center;min-height:46px;color:#fff;text-decoration:none;font:600 16px Inter,"Noto Sans Tamil",sans-serif;border-top:1px solid #ffffff22}#siteMenu a[aria-current]{color:var(--gold,#f5b800)}'+
 '@media(max-width:600px){#menuBtn .mt{display:none}}@media(max-width:480px){header.top .in{flex-wrap:wrap;gap:4px 8px;padding:8px 12px}header.top img{height:28px}header.top a{font-size:14.5px;gap:8px}header.top .back{display:none}#menuBtn{padding:5px 9px}#langBtn{padding:4px 9px!important;font-size:13px!important}header.top .in>span{gap:6px!important}header.top .in>a{min-width:0;max-width:100%;overflow-wrap:anywhere}}';
 document.head.appendChild(st);
 var b=document.createElement('button');b.type='button';b.id='menuBtn';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','siteMenu');
 var ta=function(){return document.documentElement.lang==='ta'};
 var label=function(){b.innerHTML='<span aria-hidden="true">☰</span><span class="mt"></span>';b.lastChild.textContent=ta()?'மெனு':'Menu';b.setAttribute('aria-label',ta()?'மெனு':'Menu')};label();
 host.insertBefore(b,host.firstChild);
 var m=document.createElement('nav');m.id='siteMenu';m.setAttribute('aria-label','Site menu');hdr.appendChild(m);
 var here=(location.pathname.split('/').pop()||'index.html');
 function fill(){var d=document.createElement('div');L.forEach(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=ta()?x[2]:x[1];if(x[0]===here)a.setAttribute('aria-current','page');d.appendChild(a)});m.textContent='';m.appendChild(d)}
 function shut(){m.classList.remove('open');b.setAttribute('aria-expanded','false')}
 b.addEventListener('click',function(e){e.stopPropagation();if(m.classList.contains('open')){shut();return}fill();label();m.classList.add('open');b.setAttribute('aria-expanded','true')});
 m.addEventListener('click',function(e){if(e.target.closest('a'))shut()});
 document.addEventListener('click',function(e){if(!e.target.closest('#siteMenu'))shut()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
 new MutationObserver(function(){label();if(m.classList.contains('open'))fill()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
