/* KK254 — shared front-end behaviour */
document.addEventListener('DOMContentLoaded', function(){

  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links){
    toggle.addEventListener('click', ()=> links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> links.classList.remove('open')));
  }

  // footer year
  document.querySelectorAll('.js-year').forEach(el=> el.textContent = new Date().getFullYear());

  // count this visit (public pages only — dashboard excludes itself)
  if (window.KK254DB && !document.body.classList.contains('no-track')){
    window.KK254DB.incrementVisitor();
  }
});

function kkToast(message){
  let t = document.querySelector('.toast');
  if (!t){
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = message;
  requestAnimationFrame(()=> t.classList.add('show'));
  clearTimeout(window.__kkToastTimer);
  window.__kkToastTimer = setTimeout(()=> t.classList.remove('show'), 3200);
}
