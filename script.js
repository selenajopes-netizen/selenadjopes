const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));document.querySelector('#year').textContent=new Date().getFullYear();

// ---- CMS content: everything below reads content/site.json (edited in
// the /admin CMS) and updates the page. If the file cannot load, the
// page keeps the words already written in index.html. ----
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function setText(id, value){const el=document.getElementById(id); if(el && value){el.textContent=value;}}
function bookCard(b, big){
  const buy = (b.buy_url && b.buy_label)
    ? '<a class="btn primary" href="'+esc(b.buy_url)+'" target="_blank" rel="noopener noreferrer">'+esc(b.buy_label)+' ↗</a>' : '';
  if(!b.cover){
    return '<article class="book-card mystery"><div class="mystery-art"><span>✦</span><small>IN DUE TIME</small><strong>BOOK FIVE</strong><em>???</em></div><div class="book-info"><span class="status">'+esc(b.status)+'</span><h3>'+esc(b.title)+'</h3><p>'+esc(b.description)+'</p>'+buy+'</div></article>';
  }
  const imgCls = big ? 'official-cover' : '';
  const cardCls = big ? 'published-card' : 'book-card';
  const infoCls = big ? '' : 'book-info';
  return '<article class="'+cardCls+'"><img class="'+imgCls+'" src="'+esc(b.cover)+'" alt="'+esc(b.cover_alt||b.title)+'" loading="lazy"><div class="'+infoCls+'"><span class="status">'+esc(b.status)+'</span><h3>'+esc(b.title)+'</h3><p>'+esc(b.description)+'</p>'+buy+'</div></article>';
}
function renderSite(c){
  if(c.hero){
    setText('hero-eyebrow', c.hero.eyebrow);
    setText('hero-h1', c.hero.heading_line_1);
    setText('hero-h2', c.hero.heading_line_2);
    const hs=document.getElementById('hero-script'); if(hs && c.hero.script){hs.innerHTML=esc(c.hero.script);}
    setText('hero-copy', c.hero.copy);
    setText('hero-quote', '“'+c.hero.quote+'”');
  }
  if(Array.isArray(c.books_published)){
    const g=document.getElementById('published-grid');
    if(g){g.innerHTML=c.books_published.map(function(b){return bookCard(b,true);}).join('');}
  }
  if(Array.isArray(c.books_series)){
    const g=document.getElementById('series-grid');
    if(g){g.innerHTML=c.books_series.map(function(b){return bookCard(b,false);}).join('');}
  }
  if(Array.isArray(c.coming_soon)){
    const g=document.getElementById('coming-grid');
    if(g){g.innerHTML=c.coming_soon.map(function(b){return bookCard(b,false);}).join('');}
  }
  if(c.about){
    const box=document.getElementById('about-copy');
    if(box){
      let html='<p class="eyebrow">BEHIND THE STORIES</p><h2>'+esc(c.about.heading_line_1||'')+'<br><em>'+esc(c.about.heading_line_2||'')+'</em></h2>';
      (c.about.paragraphs||[]).forEach(function(p){html+='<p>'+esc(p)+'</p>';});
      if(c.about.signature){html+='<p class="signature">'+esc(c.about.signature)+'</p>';}
      box.innerHTML=html;
    }
  }
  if(c.connect){
    setText('connect-note', c.connect.note);
    const fb=document.getElementById('connect-facebook');
    if(fb){ if(c.connect.facebook_url){fb.href=c.connect.facebook_url;} if(c.connect.facebook_label){fb.textContent=c.connect.facebook_label+' ↗';} }
  }
}
if(typeof fetch==='function'){
  fetch('content/site.json').then(function(r){if(!r.ok){throw new Error('no content file');}return r.json();}).then(renderSite).catch(function(){/* keep the words already on the page */});
}
if(typeof module!=='undefined'){module.exports={renderSite:renderSite,bookCard:bookCard,esc:esc};}
