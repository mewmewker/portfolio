(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const find = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  function layer(name) {
    const element = document.createElement('div');
    element.className = name;
    element.setAttribute('aria-hidden', 'true');
    document.body.append(element);
    return element;
  }

  const progress = layer('reading');
  function readProgress() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (distance ? scrollY / distance : 0) + ')';
  }
  addEventListener('scroll', readProgress, {passive:true});
  addEventListener('resize', readProgress);
  readProgress();

  if (fine.matches && !reduced.matches) {
    const ring = layer('ring');
    const dot = layer('dot');
    let target, mouseX, mouseY;
    document.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      document.body.classList.add('pointing');
      const position = 'translate3d('+event.clientX+'px,'+event.clientY+'px,0)';
      dot.style.transform = ring.style.transform = position;
      mouseX = event.clientX;
      mouseY = event.clientY;
      updateTarget(event.target);
    });
    document.addEventListener('scroll', () => {
      if (document.body.classList.contains('pointing')) {
        updateTarget(document.elementFromPoint(mouseX, mouseY));
      }
    }, {capture:true, passive:true});
    function updateTarget(element) {
      const next = element?.closest('a,button,canvas');
      if (target === next) return;
      target = next;
      ring.textContent = target?.matches('.card') ? 'СМОТРЕТЬ ↗' :
        target?.matches('canvas') ? 'ВРАЩАТЬ' : target?.matches('.links a') ? '↗' : '';
      ring.classList.toggle('active', Boolean(target));
    }
    document.documentElement.addEventListener('pointerleave', () => document.body.classList.remove('pointing'));
    for (const button of all('button,.cta,.logo,.up,.card')) {
      button.onpointermove = event => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX-rect.left)/rect.width-.5;
        const y = (event.clientY-rect.top)/rect.height-.5;
        const cover = button.querySelector('img.cover');
        if (cover) cover.style.transform = 'perspective(1400px) rotateY('+x*6+'deg) rotateX('+(-y*6)+'deg) scale(.98)';
        else button.style.transform = 'translate('+x*12+'px,'+y*10+'px)';
      };
      button.onpointerleave = () => (button.querySelector('img.cover') || button).style.transform = '';
    }
  }

  if (!find('.hero')) return;
  if (!reduced.matches && !location.hash && !scrollY) {
    try {
      if (!sessionStorage.getItem('introPlayed')) {
        sessionStorage.setItem('introPlayed','1');
        const loader = layer('loader');
        loader.append(find('.logo img').cloneNode());
        const number = document.createElement('span');
        loader.append(number);
        const start = performance.now();
        function count(now) {
          const value = Math.min(1,(now-start)/1050);
          number.textContent = Math.round(value*100)+'%';
          if (value < 1) requestAnimationFrame(count);
          else setTimeout(() => loader.remove(),550);
        }
        requestAnimationFrame(count);
        find('.intro').classList.add('enter');
      }
    } catch { /* Storage can be disabled. */ }
  }

  const section = find('#projects');
  const viewport = find('.window');
  const cards = all('.card');
  const [prev,next] = all('.controls button');
  const desktop = matchMedia('(min-width: 900px) and (min-height: 640px) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  let step, range, current;
  function showPosition() {
    const offset = desktop.matches ? Math.max(0,Math.min(range,-section.getBoundingClientRect().top)) : viewport.scrollLeft;
    if (desktop.matches) viewport.scrollLeft = offset;
    current = Math.min(cards.length-1,Math.round(offset/step));
    const format = n => String(n).padStart(2,'0');
    find('.counter').textContent = format(current+1)+' / '+format(cards.length);
    prev.disabled = current === 0;
    next.disabled = current === cards.length-1;
    find('.track div').style.transform = 'scaleX('+((offset/step+1)/cards.length)+')';
  }
  function measure() {
    section.classList.toggle('pinned',desktop.matches);
    step = cards[1].offsetLeft-cards[0].offsetLeft;
    range = step*(cards.length-1);
    section.style.height = desktop.matches ? range+innerHeight+'px' : '';
    showPosition();
  }
  function go(index,instant=false) {
    const behavior = instant || reduced.matches ? 'instant' : 'smooth';
    const offset = index*step;
    if (desktop.matches) window.scrollTo({top:section.getBoundingClientRect().top+scrollY+offset,behavior});
    else viewport.scrollTo({left:offset,behavior});
  }
  if (cards.length > 1) {
    measure();
    addEventListener('resize',measure);
    desktop.addEventListener('change',measure);
    addEventListener('scroll',()=>{ if (desktop.matches) showPosition(); },{passive:true});
    viewport.addEventListener('scroll',()=>{ if (!desktop.matches) showPosition(); });
    prev.onclick = () => go(current-1);
    next.onclick = () => go(current+1);
    cards.forEach((card,i) => card.onfocus = () => {
      if (card.matches(':focus-visible')) go(i,true);
    });
  } else find('.controls').hidden = true;

  const cloud = find('.cloud');
  const terms = new Map();
  for (const skill of all('.skills-grid > li')) {
    const stack = allTerms(skill);
    for (const name of stack) {
      if (terms.has(name)) continue;
      const term = document.createElement('span');
      term.textContent = name;
      terms.set(name,term);
      cloud.append(term);
    }
    function allTerms(item) {
      return [...item.querySelectorAll('li')].map(tag => tag.textContent);
    }
    skill.onpointerenter = () => {
      cloud.classList.add('selected');
      for (const [name,term] of terms) term.classList.toggle('lit',stack.includes(name));
    };
    skill.onpointerleave = () => cloud.classList.remove('selected');
  }
  if (!reduced.matches) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal');
        reveal.unobserve(entry.target);
      }
    });
    all('h2,.skills-grid > li,.process-list li').forEach(el => reveal.observe(el));
    find('#contact').onpointermove = event => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--light', (event.clientX-rect.left)+'px '+(event.clientY-rect.top)+'px');
    };
  }
})();
