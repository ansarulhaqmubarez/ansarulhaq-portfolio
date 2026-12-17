(function(){try{
if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window))return;
var els=document.querySelectorAll('main section:not(:first-of-type) > div, main section:not(:first-of-type) .card, footer');
if(!els.length)return;
document.documentElement.classList.add('rv-on');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.06});
els.forEach(function(el,i){el.classList.add('rv');io.observe(el)});
}catch(e){}})();
