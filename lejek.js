/* Lejek we wpisach zapleczy (22.12.2026): daty w karcie, najtańsza noc z kalendarza, przyklejony przycisk, pomiar kliknięć. */
(function(){
  var d=document,f=d.querySelector('.lejek-f');
  function iso(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)}
  function plus(x,n){var y=new Date(x);y.setDate(y.getDate()+n);return y}
  function mierz(m){try{if(window.gtag)gtag('event','lejek_klik',{miejsce:m,wpis:location.pathname})}catch(e){}}
  if(f){
    var a=f.elements.arrival,b=f.elements.departure,dzis=new Date();
    a.min=iso(dzis);a.value=iso(plus(dzis,1));b.min=iso(plus(dzis,1));b.value=iso(plus(dzis,2));
    a.addEventListener('change',function(){if(!a.value)return;var n=iso(plus(new Date(a.value+'T12:00'),1));b.min=n;if(!b.value||b.value<=a.value)b.value=n});
    f.addEventListener('submit',function(){mierz(f.getAttribute('data-lejek'))});
    var c=d.querySelector('[data-lejek-cena]');
    if(c&&c.getAttribute('data-lejek-cena')!=='nie'&&window.fetch)fetch('/oferta/ceny-dni.php',{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j||!j.ok)return;var naj=null,do30=iso(plus(dzis,30)),od=iso(plus(dzis,1));
      for(var k in j.dni)if(k>=od&&k<=do30&&j.dni[k].c&&(!naj||j.dni[k].c<naj.c))naj={c:j.dni[k].c,d:k};
      if(!naj)return;
      c.textContent='Najtańsza wolna noc w Sky Tower w ciągu 30 dni: '+naj.c.toLocaleString('pl-PL')+' zł, '+new Date(naj.d+'T12:00').toLocaleDateString('pl-PL',{day:'numeric',month:'long'})+'.';c.hidden=false;
    }).catch(function(){});
  }
  d.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('a[data-lejek]');if(x)mierz(x.getAttribute('data-lejek'))});
  var p=d.querySelector('.lejek-pasek'),k=d.querySelector('.lejek'),z=d.querySelector('.lejek-koniec,.art .cta'),g=d.getElementById('zgoda');
  if(!p||!k)return;
  p.hidden=false;var czeka=false;
  // Pasek: gdy karta oferty zniknęła u góry, a zamknięcie wpisu jeszcze nie weszło na ekran i nie ma okna cookies.
  function pokaz(){czeka=false;var ban=g&&!g.hidden&&getComputedStyle(g).display!=='none',w=k.getBoundingClientRect().bottom<0&&(!z||z.getBoundingClientRect().top>innerHeight)&&!ban;p.classList.toggle('widac',w);p.inert=!w}
  function plan(){if(!czeka){czeka=true;requestAnimationFrame(pokaz)}}
  addEventListener('scroll',plan,{passive:true});addEventListener('resize',plan);
  if(g)new MutationObserver(plan).observe(g,{attributes:true});
  pokaz();
})();
