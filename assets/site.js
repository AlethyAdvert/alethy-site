(function(){
  document.documentElement.classList.remove('no-js');
  var top=document.querySelector('.top');
  function onScroll(){ if(top) top.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // Cycle: light up steps in order as the section scrolls into view
  var steps=[].slice.call(document.querySelectorAll('.step'));
  var cyc=document.querySelector('.cycle');
  if(cyc && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          steps.forEach(function(s,i){ setTimeout(function(){s.classList.add('on')}, i*160); });
          io.disconnect();
        }
      });
    },{threshold:.35});
    io.observe(cyc);
  } else { steps.forEach(function(s){s.classList.add('on')}); }

})();
