
(()=>{'use strict';
const toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('mobile-nav');
function setMenu(open){nav.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');}
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){setMenu(false);toggle.focus();}});
window.matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)setMenu(false);});
document.querySelectorAll('.message-form').forEach(form=>{
 const card=form.closest('.request-card'),result=card.querySelector('.message-result'),preview=result.querySelector('.message-preview'),error=form.querySelector('.field-error'),wa=result.querySelector('.wa-send'),status=result.querySelector('.copy-status');
 let message='';
 form.addEventListener('submit',e=>{
  e.preventDefault();error.hidden=true;
  const invalid=Array.from(form.elements).find(el=>el.willValidate&&!el.checkValidity());
  if(invalid){error.textContent='Заполните поле «'+invalid.closest('label').childNodes[0].textContent.trim()+'».';error.hidden=false;invalid.focus();return;}
  const lines=['Здравствуйте! Обращаюсь с сайта LatAvto54.','Услуга: '+(new FormData(form).get('service')||form.dataset.service)];
  form.querySelectorAll('input,textarea').forEach(el=>{const v=el.value.trim();if(v){const label=el.closest('label').childNodes[0].textContent.trim();lines.push(label+': '+v);}});
  message=lines.join('\n');preview.textContent=message;wa.href='https://wa.me/79513605899?text='+encodeURIComponent(message);form.hidden=true;result.hidden=false;wa.focus();
 });
 result.querySelector('.edit-message').addEventListener('click',()=>{result.hidden=true;form.hidden=false;status.textContent='';form.querySelector('input,select,textarea').focus();});
 result.querySelector('.copy-message').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message);status.textContent='Текст скопирован.';}catch{status.textContent='Не удалось скопировать автоматически. Выделите текст сообщения и скопируйте его вручную.';}});
});})();
(()=>{'use strict';
const here=location.pathname.split('/').filter(Boolean).pop();
document.querySelectorAll('.desktop-nav a').forEach(a=>{if(here&&a.getAttribute('href').includes(here+'/'))a.setAttribute('aria-current','page');});
document.querySelectorAll('.case-grid').forEach(g=>{const cards=[...g.children];if(cards.length>6){cards.slice(6).forEach(c=>c.classList.add('is-hidden'));const b=document.createElement('button');b.type='button';b.className='button cases-more';b.textContent='Показать ещё '+(cards.length-6);b.onclick=()=>{cards.forEach(c=>c.classList.remove('is-hidden'));b.remove();};g.after(b);}});
const imgs=[...document.querySelectorAll('.case-photo img')];if(!imgs.length)return;
const d=document.createElement('dialog');d.className='lightbox';
d.innerHTML='<img alt=""><button class="lb-close" aria-label="Закрыть">×</button><button class="lb-prev" aria-label="Предыдущее фото">‹</button><button class="lb-next" aria-label="Следующее фото">›</button>';
document.body.append(d);let i=0;const im=d.querySelector('img');
const show=n=>{i=(n+imgs.length)%imgs.length;im.src=imgs[i].src;im.alt=imgs[i].alt;};
imgs.forEach((x,n)=>x.closest('.case-photo').addEventListener('click',()=>{show(n);d.showModal();}));
d.querySelector('.lb-close').onclick=()=>d.close();
d.querySelector('.lb-prev').onclick=()=>show(i-1);
d.querySelector('.lb-next').onclick=()=>show(i+1);
d.addEventListener('click',e=>{if(e.target===d)d.close();});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
let sx=0;d.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;});
d.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));});
})();
