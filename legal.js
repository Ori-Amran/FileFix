(()=>{'use strict';
const sections=[...document.querySelectorAll('[data-legal-lang]')];
const button=document.getElementById('legalLangBtn');
let language='he';
try{language=localStorage.getItem('filex-lang')==='en'?'en':'he'}catch{}
function apply(next){
 language=next==='en'?'en':'he';
 document.documentElement.lang=language;
 document.documentElement.dir=language==='he'?'rtl':'ltr';
 sections.forEach(section=>{section.hidden=section.dataset.legalLang!==language});
 document.querySelectorAll('[data-he]').forEach(el=>{el.textContent=language==='he'?el.dataset.he:el.dataset.en});
 if(button)button.textContent=language==='he'?'EN':'עב';
 try{localStorage.setItem('filex-lang',language)}catch{}
}
if(button)button.addEventListener('click',()=>apply(language==='he'?'en':'he'));
const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
apply(language);
})();