(function(){
var d=document,r=d.documentElement;
var b=d.getElementById('theme');
if(b){b.addEventListener('click',function(){
var dark=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
var n=dark?'light':'dark';r.setAttribute('data-theme',n);
try{localStorage.setItem('theme',n)}catch(e){}
});}
var els=d.querySelectorAll('.rv');
if(!('IntersectionObserver' in window)){for(var i=0;i<els.length;i++)els[i].classList.add('in');return;}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15});
for(var j=0;j<els.length;j++){els[j].style.transitionDelay=(j%4*60)+'ms';io.observe(els[j]);}
})();
