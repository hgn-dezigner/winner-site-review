const $ = s => document.querySelector(s)
const modal = $('#modal')
const esc = s => String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const safe = s => /^(https?:\/\/|\/(?![\\/]))/.test(s)?esc(s):''
const href = s => /^(tel:|mailto:)/.test(s)?esc(s):safe(s)
const icon = d => '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'
const user=icon('<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 7 0 0116 0v2"/>')
const pin=icon('<path d="M12 22S4 14 4 9a8 8 0 1116 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.5"/>')
const handset=icon('<path d="M5 3h3l2 5-2.6 2.4a16 16 0 0 0 6.2 6.2L16 14l5 2v3c0 1.1-.9 2-2 2C10.7 21 3 13.3 3 5a2 2 0 0 1 2-2Z"/>')
const arrows='<button class="prev" aria-label="Предыдущий кадр">'+icon('<path d="m15 5-7 7 7 7"/>')+'</button><button class="next" aria-label="Следующий кадр">'+icon('<path d="m9 5 7 7-7 7"/>')+'</button>'
const media=(src,alt='',eager=false)=>!safe(src)?'':/\.mp4$/i.test(src)?'<video controls playsinline preload="metadata" src="'+safe(src)+'"></video>':'<img '+(eager?'fetchpriority="high"':'loading="lazy"')+' alt="'+esc(alt)+'" src="'+safe(src)+'">'
const crest='<span class="crest" aria-hidden="true"></span>'
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const marker=`<svg viewBox="0 0 120 30" class="bit" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
 <circle cx="15" cy="15" r="12"/><circle cx="105" cy="15" r="12"/>
 <path d="M27 10C21 10 21 20 27 20L53 17Q58 21 60 15Q58 9 53 13ZM93 10C99 10 99 20 93 20L67 17Q62 21 60 15Q62 9 67 13Z"/>
 <path d="M32 11v8m56-8v8M56 15h8M7 15a8 8 0 0 1 4-7m102 7a8 8 0 0 1-4 7"/>
</svg>`
function popup(html,label,type) {
 modal.className=type
 modal.setAttribute('aria-label',label)
 modal.innerHTML=reviewPaths('<button autofocus class="close" aria-label="Закрыть">'+icon('<path d="M3 3l18 18M21 3 3 21"/>')+'</button>'+html)
 modal.showModal()
 modal.querySelector('.close').onclick=()=>modal.close()
}
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{modal.onkeydown=modal.ontouchstart=modal.ontouchend=modal.ontouchcancel=null;modal.replaceChildren()}
window.addEventListener('pagehide',()=>{
 if(modal.open)modal.close()
})
// Save the position before navigating away, while the originating entry is current.
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]')
 if(!link||link.target||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
 if(!/^https?:$/.test(link.protocol)||link.href.split('#')[0]===location.href.split('#')[0])return
 history.replaceState({...history.state,winnerScroll:window.scrollY},'')
})
function swipe(surface,move){
 let start
 surface.ontouchstart=e=>{start=e.touches.length===1&&!e.target.closest('video')?e.touches[0]:null}
 surface.ontouchcancel=()=>{start=null}
 surface.ontouchend=e=>{
  if(!start||e.touches.length)return
  const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY
  start=null
  if(Math.abs(x)>55&&Math.abs(x)>1.5*Math.abs(y))move(x<0?1:-1)
 }
}
const flatten=s=>s.replace(/\/winner-site-review\/(?:media|fonts|uploads)\//g,'/winner-site-review/').replace(/\/winner-site-review\/([a-z-]+)(?=["'#?])/g,'/winner-site-review/$1.html')
const reviewPaths=html=>flatten(html.replace(/(\b(?:src|href|poster)=["'])\/(?!\/)/g,'$1'+root))
const root='/winner-site-review/'
fetch(root+'content.json').then(r=>r.json()).then(data=>({data})).then(site=>{
 if(!site)return
 const {data,editor}=site
 const pages=Object.fromEntries(data.pages.map(p=>[p.slug,p])),slug=location.pathname.slice(root.length).replace(/\.html$/,'').replace(/^index$/,'').replace(/\/$/,'')||'home',p=Object.hasOwn(pages,slug)?pages[slug]:null,home=slug==='home'
 document.body.dataset.page=p?slug:'missing'
 const nav=keys=>keys.split(' ').map(k=>'<a href="/'+k+'" '+(slug===k?'aria-current="page"':'')+'>'+esc(pages[k].title)+'</a>').join('')
 const tel='tel:'+data.phone.replace(/[^+0-9]/g,''),route='https://yandex.ru/maps/?text='+encodeURIComponent(data.address+' КСК WINNER')
 const network=href(data.vk)||'https://vk.ru/ksk_winner'
 const outbound=icon('<path d="M5 19 19 5M6 5h13v13"/>')
 const contact=`<address class="contact" id="contact" aria-label="Связаться с клубом" tabindex="-1">
  <div class="call-hours">
   <small>Администратор</small>
   <a href="${tel}" aria-label="Администратор, ${esc(data.phone)}">${esc(data.phone)}</a>
   <span>${esc(data.hours)}</span>
  </div>
  <div>
   <small>Написать нам</small>
   ${data.email?`<a href="mailto:${esc(data.email)}">${esc(data.email)}</a>`:''}
   <div class="networks"><a href="${network}">ВКонтакте${outbound}</a>${safe(data.max)?`<a href="${safe(data.max)}">MAX${outbound}</a>`:''}</div>
  </div>
  <div>
   <small>Как добраться</small>
   <a class="directions" href="${route}" aria-label="${esc(data.address)}. Открыть в Яндекс Картах">${esc(data.address)}<span>Яндекс Карты${outbound}</span></a>
  </div>
 </address>`
 const all=nav('club facilities team horses services school boarding events news gallery contacts account')
 const albumImages=pages.gallery.items.filter(i=>i.image&&!/\.mp4$/i.test(i.image)).slice(0,3)
 const head=`<header>
  <div class="nav-left"><button id="menu" aria-haspopup="dialog"><i></i>Меню</button><a href="/services">Услуги</a><a href="/boarding">Постой</a></div>
  <a class="brand" href="/" aria-label="WINNER, главная">${crest}${home?'':monogram('header')}</a>
  <div class="nav-right"><a href="/events">Соревнования</a><a href="/contacts">Контакты</a><a href="/account" aria-label="Личный кабинет">${user}<span>Кабинет</span></a></div>
 </header>`
 const foot=`<footer>${slug==="contacts"?"":`<div class="foot">
  <a class="brand" href="/" aria-label="WINNER, главная">${crest}</a>
  ${contact}
 </div>`}<a href="/" class="footer-logo" aria-label="КСК WINNER">${monogram('footer')}</a>
 <nav class="legal-links" aria-label="Правовая информация"><a href="/privacy">Политика конфиденциальности</a><a href="/cookies">Файлы cookie</a><a href="/legal">Сведения о клубе</a><a href="/terms">Условия использования сайта</a></nav>
 <div class="base"><span>© ${new Date().getFullYear()} КСК «Виннер»</span><a href="#app">Наверх</a></div></footer>`
 function cover(){
  const title=p.title.toUpperCase()==='WINNER'?monogram('cover'):'<span>'+esc(p.title)+'</span>'
  return `<section class="passage" aria-label="Знакомство с клубом">
  <div class="frame">
   <div class="cover">
    <h1 class="masthead" aria-label="${esc(p.title)}">${title}</h1>
    <div class="descriptor">Конноспортивный<br><em>комплекс</em></div>
    ${portraits()}
    <a class="enter" href="#club" aria-label="Познакомиться с клубом"><span>В клуб</span><i></i></a>
    <a class="where" aria-label="Как добраться" href="/contacts">${pin}<span>Как добраться</span></a>
    <a class="album" aria-label="Галерея" href="/gallery"><span>Галерея</span><span class="prints">${albumImages.length?albumImages.map(i=>media(i.image)).join(''):media('/media/hero-horses.webp')}</span></a>
   </div>
   <div class="landscape">${/\.mp4$/i.test(p.image)?'<video autoplay muted loop playsinline src="'+safe(p.image)+'"></video>':media(p.image,'КСК Виннер',true)}
    <div class="scene-text" tabindex="-1"><h2>${esc(p.intro)}</h2><a href="/club" class="under">О клубе</a></div>
   </div>
  </div><div id="club"></div></section>`
 }
 const dateLabel=value=>esc((value||'').split('-').reverse().join('.'))
 const newest=(a,b)=>(b.date||'').localeCompare(a.date||'')
 const board=pages.boarding
 const tiers=board.items.filter(it=>it.kind==='tier')
 const rates=tiers.map(it=>it.price?.match(/^([\d\s]+)\s*₽$/u)).filter(Boolean)
  .map(match=>Number(match[1].replace(/\s/g,''))).filter(price=>price>0)
 const fromPrice=rates.length===tiers.length&&rates.length
  ?`${new Set(rates).size>1?'от ':''}${Math.min(...rates).toLocaleString('ru-RU')} ₽ в месяц`:''
 function boardNote(){
  return `<section class="board-note" id="boarding">
    <figure>${media(board.image,board.title)}</figure>
    <div><small>Для частных владельцев</small><h2>${esc(board.title)}</h2>
    ${fromPrice?`<p>${esc(fromPrice)}</p>`:''}
    <a class="under" href="/boarding">Сравнить условия постоя</a></div>
   </section>`
 }
 // Prefer the club's report over individual protocols for the same tournament.
 function chronicle(){
  const stories=new Map()
  for(const item of [...pages.news.items].sort(newest)){
   const key=item.tournament||item.title
   if(!stories.has(key))stories.set(key,{...item,link:href(item.link)?item.link:'/news'})
  }
  for(const item of [...pages.events.items].sort(newest)){
   const key=item.tournament||`${item.date} ${item.title}`
   if(!stories.has(key))stories.set(key,{...item,title:item.tournament||item.title,link:'/events'})
  }
  const entries=[...stories.values()].sort(newest).slice(0,4)
  if(!entries.length)return ''
  return `<section class="chronicle pad"><h2>Клубный журнал</h2>${entries.map(i=>`<a class="entry" href="${href(i.link)}"><time>${dateLabel(i.date)}</time><h3>${esc(i.title)}</h3><div>${media(i.image)}</div></a>`).join('')}<div class="social">${nav('news events')}</div></section>`
 }
 function competitions(){
  const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'})
  const next=p.items.filter(i=>i.date>=today).sort((a,b)=>newest(b,a))
  const previous=p.items.filter(i=>i.date&&i.date<today).sort(newest)
  const undated=p.items.filter(i=>!i.date)
  function programme(items,label){
   if(!items.length)return ''
   const groups=new Map()
   for(const item of items){
    const key=item.tournament||''
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(item)
   }
   return `<section class="programme"><h2>${label}</h2>${[...groups].map(([title,rows])=>`
    ${title?`<h3>${esc(title)}</h3>`:''}
    ${rows.map(item=>{
     const url=href(item.link),tag=url?'a':'div'
     return `<${tag} class="fixture"${url?` href="${url}"`:''}>
      ${item.date?`<time datetime="${esc(item.date)}">${dateLabel(item.date)}</time>`:''}
      <div><strong>${esc(item.title)}</strong>${item.text?`<p>${esc(item.text)}</p>`:''}</div>
      ${url?`<span>${label==='Результаты'?'Протоколы':'Подробнее'}${outbound}</span>`:''}
     </${tag}>`
    }).join('')}`).join('')}</section>`
  }
  return `<section class="events-page">
    <div class="section-title"><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p></div>
    <div class="events-content"><div>
     ${next.length?programme(next,'Ближайшие старты'):'<p class="no-dates">Новые даты стартов пока не объявлены.</p>'}
     ${programme(undated,'Анонсы')}${programme(previous,'Результаты')}
    </div><figure>${media(p.image,'Манеж клуба',true)}</figure></div>
   </section>`
 }
 function journal() {
  return `<section class="choice" id="directions"><div class="choices"><small>Чем заняться в WINNER</small>${p.items.map((it,n)=>`<a href="${href(it.link)||'/services'}" class="option" data-n="${n}"><div class="mini">${media(it.image)}</div><span>${esc(it.title)}</span><em>${esc(it.text)}</em></a>`).join('')}<a href="/services" class="under">Все услуги</a></div>
   <div class="folio">${p.items.map((it,n)=>`<figure class="${!n?'active':''}">${media(it.image,it.title)}${marker}</figure>`).join('')}</div></section>
   ${boardNote()}
   ${chronicle()}`
 }
 function cards(items,kind=''){
  const gallery=kind==='gallery'
  return `<div class="grid ${kind}">${items.map((item,n)=>{
   const url=gallery?'':href(item.link)
   const tag=gallery?'button':url?'a':'article'
   const attrs=gallery?`type="button" data-photo="${n}" aria-haspopup="dialog"`:url?`href="${url}"`:''
   const asset=gallery&&safe(item.image)&&/\.mp4$/i.test(item.image)
    ?`<video muted playsinline preload="metadata" aria-hidden="true" src="${safe(item.image)}"></video>`
    :media(item.image,'',gallery&&n===0)
   const action=url.startsWith('tel:')?'Позвонить':url.startsWith('mailto:')?'Написать':url==='/events'?'К соревнованиям':'Подробнее'
   return `<${tag} class="tile" ${attrs}>
    ${asset?`<div class="photo">${asset}</div>`:''}
    <div class="detail">
     ${item.date?`<small>${dateLabel(item.date)}</small>`:''}
     <h2>${esc(item.title)}${url&&!/^(mailto:|tel:)/.test(url)?outbound:''}</h2>
     ${item.price?`<strong>${esc(item.price)}</strong>`:''}
     ${item.text?`<p>${esc(item.text)}</p>`:''}
     ${url&&(/^(mailto:|tel:)/.test(url)||kind==='news')?`<span class="under">${action}</span>`:''}
    </div>
   </${tag}>`
  }).join('')}</div>`
 }
 function clubNews(){
  const [feature,...rest]=[...p.items].sort(newest)
  const url=href(feature?.link)
  return `<section class="news-page">
   <div class="section-title"><h1>${esc(p.title)}</h1><div><p>${esc(p.intro)}</p><a class="under" href="${network}">Все записи ВКонтакте</a></div></div>
   ${feature?`<article class="lead-story">
    <div>${feature.date?`<time datetime="${esc(feature.date)}">${dateLabel(feature.date)}</time>`:''}
    <h2>${esc(feature.title)}</h2>${feature.text?`<p>${esc(feature.text)}</p>`:''}
    ${url?`<a class="under" href="${url}">${url==='/events'?'Результаты турнира':'Читать дальше'}</a>`:''}</div>
    <figure>${media(feature.image||p.image,'',true)}</figure>
   </article>`:''}
   ${rest.length?cards(rest,'news'):''}
  </section>`
 }
 function boarding(){
  const features=board.items.filter(it=>it.kind!=='tier'&&it.kind!=='faq')
  const faq=board.items.filter(it=>it.kind==='faq')
  const album=[board,...features].filter(it=>it.image)
  const heading=`<section class="boarding-spread" id="boarding">
    <div class="board-copy">
     <div class="running-title"><a href="/services">Услуги</a>${marker}</div>
     <h1>${esc(board.title)}</h1>
     <p>${esc(board.intro)}</p>
     <dl class="tariffs">${tiers.map(it=>`<div><dt>${esc(it.title)}</dt><dd class="amount">${esc(it.price)}<span> / мес.</span></dd><dd>${esc(it.text)}</dd></div>`).join('')}</dl>
     <div class="board-actions"><button type="button" class="inquiry" aria-haspopup="dialog">Узнать о местах ${outbound}</button>${features.length?'<a class="under" href="#care">Условия содержания</a>':''}</div>
    </div>
    <div class="stable-plate">
     <div class="stable-photos" aria-live="polite">${album.map((it,n)=>`<figure ${n?'hidden':''}>${media(it.image,n?it.title:'Конюшня WINNER',!home&&!n)}<figcaption>${n?esc(it.title):'Конюшня WINNER'}</figcaption></figure>`).join('')}</div>
     ${album.length>1?`<div class="controls">${arrows}</div>`:''}
    </div>
   </section>`
  return heading+(features.length?`<section id="care" class="pad">
   <small>Для лошади и владельца</small><h2>Условия содержания</h2>
   <div class="care-grid">${features.map((it,n)=>`<article><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>${href(it.link)?'<a class="under" href="'+href(it.link)+'">Посмотреть площадки</a>':''}</article>`).join('')}</div>
   </section>`:'')+(faq.length?`<section class="questions pad"><h2>Часто спрашивают</h2><div>${faq.map(it=>`<details><summary>${esc(it.title)}</summary><p>${esc(it.text)}</p></details>`).join('')}</div></section>`:'')
 }
 function staff(){
  const directory=p.items.map((it,n)=>{
   const portrait=it.image?media(it.image,it.title,n<3):'<span aria-hidden="true">'+esc(it.title.split(' ').map(s=>s[0]).join(''))+'</span>'
   return `<article class="member">
     <div class="headshot">${portrait}</div>
     <h2>${esc(it.title)}</h2><small>${esc(it.text)}</small>
   </article>`
  }).join('')
  const bar=''
  return `${bar?`<div class="draft-bar">${bar}</div>`:''}
   <section class="people"><div class="section-title"><h1>${esc(p.title)}</h1>${marker}<p>${esc(p.intro)}</p></div>
    ${directory?'<div class="profiles">'+directory+'</div>':`<figure class="team-place">${media(p.image,'Конюшня WINNER',true)}</figure>`}
    <a class="under team-call" href="${tel}">${handset}Позвонить в клуб</a>
   </section>`
 }
 function contents(){
  const items=[...p.items,{title:board.title,text:'Условия содержания и выбор конюшни.',image:board.image,link:'/boarding',price:fromPrice}]
  return `<div class="section-title"><h1>${esc(p.title)}</h1>${marker}<p>${esc(p.intro)}</p></div><div class="catalog" id="activities">
   <section class="listing"><h2>Занятия и прогулки</h2>
    <div class="offer-list">${items.map((it,n)=>{
     const link=href(it.link)
     const heading=link==='/parties'?'<h2>События и съёмка</h2>':link==='/boarding'?'<h2 id="boarding">Для владельцев</h2>':''
     return `${heading}<a class="offer" href="${link||'#contact'}" data-n="${n}"><div class="mini">${media(it.image)}</div><h3>${esc(it.title)}</h3><p>${esc(it.text)}${it.price&&it.price!=='По запросу'?'<br><strong>'+esc(it.price)+'</strong>':''}</p></a>`
    }).join('')}</div>
    <a class="under" href="#contact">Уточнить стоимость у администратора</a>
   </section>
   <div class="preview">${items.map((it,n)=>`<figure class="${!n?'active':''}">${media(it.image||p.image,it.title,n===0)}<figcaption>${esc(it.title)}</figcaption></figure>`).join('')}</div>
  </div>`
 }
 function details(items){
  return `<div class="guide">${items.map(it=>{
   const url=href(it.link),tag=url?'a':'div'
   return `<${tag}${url?` href="${url}"`:''}><h2>${esc(it.title)}${url?outbound:''}</h2>${it.text?`<p>${esc(it.text)}</p>`:''}${it.price?`<strong>${esc(it.price)}</strong>`:''}</${tag}>`
  }).join('')}</div>`
 }
 function inside(){
  const service=pages.services.items.find(it=>it.link==='/'+slug)
  const parentLink=service||slug==='school'?'<a href="/services#activities">Услуги</a>':'<a href="/">Главная</a>'
  const compact=slug==='school'||(service&&p.items.length<=2)
  const action=slug==='contacts'?contact:
   slug==='account'?'<div class="account-start"><p>Вход и регистрация отключены в версии для просмотра.</p></div>':
   slug==='club'||slug==='horses'||slug==='school'?'':`<a class="under" href="#contact">${service?.price==='По запросу'?'Узнать стоимость':'Связаться с клубом'}</a>`
  const intro=`<section class="inside${compact?' compact':''}">
   <div>${parentLink}${marker}<h1>${esc(p.title)}</h1><p>${slug==='account'?'Для частных владельцев WINNER. ':esc(p.intro)}</p>
    ${service?.price&&service.price!=='По запросу'?'<p><strong>'+esc(service.price)+'</strong></p>':''}
    ${compact&&p.items.length?details(p.items):''}${action}
   </div><figure>${media(p.image,p.title,true)}</figure></section>`
  if(slug==='account'||compact||!p.items.length)return intro
  return intro+`<section class="pad">${cards(p.items,slug)}</section>`
 }
 function tour(){
  const ring=`<svg class="round-pen" viewBox="0 0 640 460" role="img" aria-label="Бочка. Схема круглой площадки диаметром 21 метр">
  <g stroke="currentColor" fill="none"><circle cx="320" cy="230" r="189"/><circle cx="320" cy="230" r="183"/><circle cx="320" cy="230" r="174" stroke-dasharray="3 6"/>
  <path d="M92 230h176m104 0h176M320 12v60m0 316v60"/><circle cx="137" cy="230" r="4"/><circle cx="503" cy="230" r="4"/></g>
  <text x="320" y="243" fill="currentColor" font-family="Club,serif" font-size="46" text-anchor="middle">21 м</text></svg>`
  return `<section class="tour">
   <div class="tour-head"><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p></div>
   <div class="tour-body">
    <div class="tour-view" aria-live="polite">${p.items.map((it,n)=>`<figure ${n?'hidden':''}>${it.image?media(it.image,it.title,n===0):it.title==='Бочка'?ring:media(p.image)}
     <figcaption><h2>${esc(it.title)}</h2><p>${esc(it.text)}${it.price?'<br>'+esc(it.price):''}</p>${href(it.link)?'<a class="under" href="'+href(it.link)+'">Подробнее</a>':''}</figcaption>
     </figure>`).join('')}
     <div class="controls">${arrows}</div>
    </div>
    <div class="tour-picker" role="group" aria-label="Объекты клуба">${p.items.map((it,i)=>`<button aria-pressed="${!i}">${esc(it.title)}</button>`).join('')}</div>
   </div>
  </section>`
 }
 let body=''
 if(home)body=cover()+journal()
 else if(p){
 document.title=p.title+' — КСК WINNER'
 if(slug==='facilities'&&p.items.length)body=tour()
 else if(slug==='services'&&p.items.length)body=contents()
 else if(slug==='boarding')body=boarding()
 else if(slug==='team')body=staff()
 else if(slug==='events')body=competitions()
 else if(slug==='news')body=clubNews()
 else if(slug==='gallery'&&p.items.length)body=`<section class="album-page"><div class="section-title"><h1>${esc(p.title)}</h1>${marker}<p>${esc(p.intro)}</p></div>${cards(p.items,slug)}</section>`
 else body=inside()
 }else{
 document.title='404 · Страница не найдена — КСК WINNER'
 body=missingPage()
 }
 $('#app').innerHTML=reviewPaths(head+'<main>'+body+'</main>'+foot)
 if(!p)feedHorses()
 document.querySelectorAll('header a:not(.brand)').forEach(a=>{
  if(a.pathname===location.pathname) a.setAttribute('aria-current','page')
 })
 $('#menu').onclick=()=>popup(`<div class="menu-body">
  <a href="/" class="brand" aria-label="WINNER, главная">${crest}${monogram('menu')}</a>
  <nav class="full">${all}</nav>
  <div class="menu-foot"><a href="${tel}">${esc(data.phone)}</a>${marker}<a href="/contacts">${esc(data.address)}</a></div>
 </div>`,'Навигация','menu-panel')
 if($('.catalog')){
  const rows=[...document.querySelectorAll('.offer')], previews=[...document.querySelectorAll('.preview figure')]
  function choose(n){
   rows.forEach((row,i)=>row.classList.toggle('active',i===n))
   previews.forEach((f,i)=>{
    f.classList.toggle('active',i===n)
    f.inert=i!==n
    if(i!==n) f.querySelector('video')?.pause()
   })
  }
  rows.forEach((row,n)=>{row.onmouseenter=row.onfocus=()=>choose(n)})
  choose(0)
 }
 const stable=$('.stable-plate')
 if($('.inquiry'))$('.inquiry').onclick=()=>{
  const subject=encodeURIComponent('Постой лошади в WINNER')
  const note=encodeURIComponent('Здравствуйте! Подскажите, пожалуйста, есть ли свободные денники на интересующую меня дату?\n\nПланируемый заезд — \nКонюшня — ')
  popup(`<div class="inquiry-body">${crest}<h2>Места на постой</h2>
    <p>Укажите, когда планируете заезд и какая конюшня вам подходит. Администратор подскажет, где есть свободные денники, и договорится с вами о визите.</p>
    <small>${esc(data.hours)}</small><a class="phone" href="${tel}">${esc(data.phone)}</a>
    <div class="social">${data.email?`<a href="mailto:${esc(data.email)}?subject=${subject}&amp;body=${note}">Написать на почту</a>`:''}
    <a href="${network}">ВКонтакте</a>${safe(data.max)?'<a href="'+safe(data.max)+'">MAX</a>':''}</div>
   </div>`,'Места на постой','inquiry-dialog')
 }
 if(stable?.querySelector('.next')){
  const frames=[...stable.querySelectorAll('figure')]
  let current=0
  function go(step){
   frames[current].querySelector('video')?.pause()
   frames[current].hidden=true
   current=(current+step+frames.length)%frames.length
   frames[current].hidden=false
  }
  stable.querySelector('.prev').onclick=()=>go(-1)
  stable.querySelector('.next').onclick=()=>go(1)
  stable.onkeydown=e=>{
   if(e.target.closest('video'))return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}
  }
  swipe(stable,go)
 }
 if($('.tour')){
  let current=0
  const views=[...document.querySelectorAll('.tour-view figure')], buttons=[...document.querySelectorAll('.tour-picker button')]
  function visit(index){
   current=(index+views.length)%views.length
   views.forEach((view,i)=>{
    view.hidden=i!==current
    if(i!==current)view.querySelector('video')?.pause()
    buttons[i].setAttribute('aria-pressed',String(i===current))
   })
   const picker=$('.tour-picker')
   if(picker.scrollWidth>picker.clientWidth){
    const button=buttons[current]
    picker.scrollTo({left:button.offsetLeft-(picker.clientWidth-button.offsetWidth)/2,behavior:reduce.matches?'instant':'smooth'})
   }
  }
  buttons.forEach((b,i)=>b.onclick=()=>visit(i))
  $('.tour .prev').onclick=()=>visit(current-1)
  $('.tour .next').onclick=()=>visit(current+1)
  $('.tour-body').onkeydown=e=>{
   if(e.target.closest('video')||!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   visit(current+(e.key==='ArrowRight'?1:-1))
   if(e.target.closest('.tour-picker'))buttons[current].focus({preventScroll:true})
  }
  swipe($('.tour-view'),step=>visit(current+step))
 }
 if(home) book()
 const saved=history.state?.winnerScroll
 if(performance.getEntriesByType('navigation')[0]?.type==='back_forward'&&Number.isFinite(saved)){
  document.fonts.ready.then(()=>window.scrollTo({top:saved,behavior:'instant'}))
 }else if(['#contact','#club','#directions','#activities','#care','#boarding'].includes(location.hash)){
  const target=document.getElementById(location.hash.slice(1))
  if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}))
 }
 document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>{
  popup('<div class="light"><figure aria-live="polite"></figure><div class="controls">'+arrows+'<span class="count"></span></div></div>','Галерея','album-panel')
  let cur=+b.dataset.photo
  const frame=modal.querySelector('figure')
  const count=modal.querySelector('.count')
  const number=n=>String(n).padStart(2,'0')
  const show=d=>{
   cur=(cur+d+p.items.length)%p.items.length
   const i=p.items[cur]
   frame.innerHTML=reviewPaths(media(i.image,'',true)+'<figcaption>'+esc(i.title)+'</figcaption>')
   count.innerHTML=number(cur+1)+'<i aria-hidden="true"></i>'+number(p.items.length)
   count.setAttribute('aria-label','Фото '+(cur+1)+' из '+p.items.length)
   count.style.setProperty('--progress',(cur+1)/p.items.length)
  }
  show(0)
  modal.querySelector('.next').onclick=()=>show(1)
  modal.querySelector('.prev').onclick=()=>show(-1)
  swipe(modal,show)
  modal.onkeydown=e=>{
   if(e.target.closest('video')||!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.preventDefault()
   show(e.key==='ArrowRight'?1:-1)
  }
 })
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}))
 document.querySelectorAll('.tile,.entry,.choice,.care-grid article').forEach(el=>{el.classList.add('reveal');io.observe(el)})
}).catch(e=>{
 console.error(e)
 $('#app').innerHTML=reviewPaths('<p class="pad" role="alert">Не удалось загрузить страницу. <a id="retry-page">Попробовать снова</a></p>')
 $('#retry-page').href=location.href
 $('#retry-page').onclick=event=>{event.preventDefault();location.reload()}
})

function missingPage(){
 return `<section class="missing" aria-labelledby="lost-title">
  ${runawayNumber()}
  <h1 id="lost-title" aria-label="Ошибка 404. Страница ускакала">Страница <em>ускакала</em></h1>
  <p role="status" aria-live="polite">Зато лошадь на месте.</p>
  <div class="lost-actions">
   <a href="/" class="lost-home">${icon('<path d="M20 12H4m7-7-7 7 7 7"/>')}На главную</a>
   <button type="button" class="feed">${carrot()}Дать морковку</button>
  </div>
 </section>`
}

function feedHorses(){
 const horses=[...document.querySelectorAll('.lost-horse')]
 const feed=$('.feed'),treat=feed.querySelector('svg'),love=$('.lost-love'),line=$('.missing [role=status]')
 let current=0
 feed.onclick=async()=>{
  if(feed.hasAttribute('aria-disabled'))return
  feed.setAttribute('aria-disabled','true')
  const horse=horses[current]
  const animate=!reduce.matches&&typeof treat.animate==='function'
  const met=async animation=>animation.finished.catch(()=>{})
  try{
   if(animate){
    const from=treat.getBoundingClientRect(),to=horse.querySelector('.muzzle').getBoundingClientRect()
    const dx=to.x+to.width/2-from.x-from.width/2,dy=to.y+to.height/2-from.y-from.height/2
    const travel=treat.animate([
     {transform:'none'},
     {transform:`translate(${dx*.62}px,${dy*.32}px) rotate(60deg) scale(1.45)`,offset:.44},
     {transform:`translate(${dx}px,${dy}px) rotate(${current?125:185}deg) scale(1.3)`,offset:.86},
     {transform:`translate(${dx}px,${dy}px) scale(0)`}
    ],{duration:760,easing:'cubic-bezier(.36,.02,.28,1)'})
    horse.classList.add('nibble')
    await met(travel)
    love.setAttribute('transform',`translate(${current?640:284} 213)`)
    await met(love.animate([
     {opacity:0,translate:'0 13px'},{opacity:1,translate:'0 0',offset:.2},
     {opacity:1,translate:'0 -13px',offset:.62},{opacity:0,translate:'0 -34px'}
    ],{duration:720,easing:'ease-out'}))
   }
   horse.classList.remove('is-here')
   current=1-current
   horses[current].classList.add('is-here')
   line.textContent=current?'На хруст прибежала вторая. Ей тоже?':'Теперь обе довольны!'
  }finally{
   horse.classList.remove('nibble')
   feed.removeAttribute('aria-disabled')
  }
 }
}

// The cover parts to reveal the full-width photograph. No wheel or touch interception.
function book(){
 const frame=$('.frame'), passage=$('.passage'), scene=$('.landscape'), cover=$('.cover')
 const clamp=v=>Math.min(1,Math.max(0,v))
 function ease(value){const x=clamp(value);return x*x*(3-2*x)}
 const photos=[...document.querySelectorAll('.folio figure')]
 const options=[...document.querySelectorAll('.option')]
 function select(n){photos.forEach((f,i)=>f.classList.toggle('active',i===n));options.forEach((a,i)=>a.classList.toggle('active',i===n))}
 options.forEach((a,n)=>{a.onmouseenter=a.onfocus=()=>select(n)})
 select(0)
 const native=CSS.supports('animation-timeline:scroll(root)')&&CSS.supports('animation-range:0px 84svh')
 const left=$('.p0'),right=$('.p1'),title=$('.masthead'),intro=$('.scene-text')
 const fading=cover.querySelectorAll('.masthead,.descriptor,.enter,.where,.album')
 const picture=scene.querySelector('img,video')
 const desktop=matchMedia('(pointer:fine) and (min-width:801px)')
 let queued=false, focusIntro=location.hash==='#club',dist=0,start=0,last=-1
 $('.enter').addEventListener('click',()=>{focusIntro=true;update()})
 function adjustMotion(){
  const movie=scene.querySelector('video')
  if(movie){if(reduce.matches)movie.pause();else movie.play().catch(()=>{})}
  if(!native&&reduce.matches){
   for(const el of [left,right,...fading,scene,picture,intro])if(el){
    el.style.removeProperty('opacity');el.style.removeProperty('transform')
   }
  }
  measure()
 }
 function measure(){
  dist=passage.offsetHeight-frame.offsetHeight
  start=passage.getBoundingClientRect().top+scrollY
  last=-1
  update()
 }
 function paint(){
  queued=false
  const t=dist<=0?1:clamp((scrollY-start)/dist)
  if(t===last&&!focusIntro)return
  last=t
  if(!native&&!reduce.matches){
   const open=ease(t),exit=1-ease(t/.34),show=ease((t-.53)/.41)
   left.style.transform='translate3d('+(-51*open)+'vw,0,0)'
   right.style.transform='translate3d('+(51*open)+'vw,0,0)'
   title.style.transform='translateY('+(-19*open)+'svh)'
   for(const el of fading)el.style.opacity=exit
   scene.style.opacity=ease((t-.045)/.58)
   if(picture)picture.style.transform=desktop.matches?'scale('+(1.065-.065*open)+')':''
   intro.style.opacity=show
   intro.style.transform='translateY('+(24-24*show)+'px)'
  }
  const hideScene=!reduce.matches&&t<.62,hideCover=!reduce.matches&&t>=.27
  if(scene.inert!==hideScene)scene.inert=hideScene
  if(cover.inert!==hideCover)cover.inert=hideCover
  if(focusIntro && (t>=.99||reduce.matches)){
   focusIntro=false
   $('.scene-text').focus({preventScroll:true})
  }
 }
 function update(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 window.addEventListener('scroll',update,{passive:true})
 window.addEventListener('resize',measure)
 reduce.addEventListener('change',adjustMotion)
 new ResizeObserver(measure).observe(passage)
 adjustMotion()
}

