$(function(){
  const nav=$('#site-nav');
  $(window).on('scroll',function(){nav.toggleClass('scrolled',window.scrollY>40)}).trigger('scroll');
  $('.nav-link').on('click',function(){$('.navbar-collapse').collapse('hide')});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$(entry.target).addClass('visible');observer.unobserve(entry.target)}}),{threshold:.12});
  $('.reveal').each((_,el)=>observer.observe(el));
  const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const $el=$(entry.target), end=parseFloat($el.data('count')), suffix=end%1?'+':'+';let start=0, duration=1000, initial=performance.now();function tick(now){const p=Math.min((now-initial)/duration,1),value=start+(end-start)*(1-Math.pow(1-p,3));$el.text((end%1?value.toFixed(1):Math.floor(value))+suffix);if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick);counterObserver.unobserve(entry.target)}),{threshold:.6});
  $('[data-count]').each((_,el)=>counterObserver.observe(el));
  $(document).on('mousemove',e=>$('.cursor-glow').css({left:e.clientX,top:e.clientY}));
});
