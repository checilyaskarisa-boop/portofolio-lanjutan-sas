const bar=document.getElementById('bar'),topBtn=document.getElementById('toTop');
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';topBtn.classList.toggle('show',scrollY>450)}
addEventListener('scroll',updateScroll);updateScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const modal=document.getElementById('modal');
function closeModal(){modal.hidden=true;modal.innerHTML=''}
function showAccount(name,account){modal.hidden=false;modal.innerHTML=`<div class="box"><button class="x" aria-label="Tutup">×</button><div class="ic">✦</div><h3>${name}</h3><p class="acc"></p><button class="btn light copy">Salin akun</button></div>`;modal.querySelector('.acc').textContent=account;modal.querySelector('.x').onclick=closeModal;modal.querySelector('.copy').onclick=async()=>{try{await navigator.clipboard.writeText(account);modal.querySelector('.copy').textContent='Tersalin!'}catch{modal.querySelector('.copy').textContent=account}}}
document.querySelectorAll('.soc').forEach(b=>b.addEventListener('click',()=>showAccount(b.dataset.name,b.dataset.account)));
document.querySelectorAll('[data-image]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();modal.hidden=false;modal.innerHTML=`<div class="box big"><button class="x" aria-label="Tutup">×</button><img alt="Foto proyek" src="${a.dataset.image}"></div>`;modal.querySelector('.x').onclick=closeModal}));
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
