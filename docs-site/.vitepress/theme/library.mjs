import { mixedText } from './bidi.mjs'
import directory from './directory.json' with { type: 'json' }
import { persian } from './persian.mjs'
import { ancestry, breadcrumb } from './breadcrumbs.mjs'
// The journal and course indexes share the same markup as Software Engineering.
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const git = 'https://github.com/ardavanshamroshan'
const projects = {
  "system-design": "systems",
  "database-engineering-fundumentals": "data",
  "designpatterns": "patterns",
  "ai-skills": "ai",
  "filament-file-explorer": "filament",
  "pydd": "pydd",
  "pydump": "pydump"
}
export const project = repo => projects[repo] || 'library'
function languages(alternate,fa) {
  const globe='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.25"/><ellipse cx="12" cy="12" rx="4" ry="9.25"/><path d="M3 12h18"/></svg>'
  const tick='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 8 3.3 3.3L13 4.7"/></svg>'
  const current=fa?'فارسی':'English'
  const title=fa?'تغییر زبان، فارسی':'Change language, English'
  const english='<bdi lang="en">English</bdi>', persian='<bdi lang="fa">فارسی</bdi>'
  const selected=label=>`<span aria-current="true">${label}${tick}</span>`
  const link=(lang,label)=>`<a href="${esc(alternate)}" target="_self" hreflang="${lang}" data-alternate>${label}</a>`
  return `<details class="languages">
    <summary aria-label="${title}" title="${title}">${globe}<span>${current}</span><svg class="caret" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m2 4 4 4 4-4"/></svg></summary>
    <div>
      ${fa?link('en',english):selected(english)}
      ${!alternate?'<a target="_self" href="/fa/" hreflang="fa"><bdi lang="fa">کتابخانهٔ فارسی</bdi><span aria-hidden="true">↗</span></a>':fa?selected(persian):link('fa',persian)}
    </div>
  </details>`
}

function badge(count,fa) {
  return `<span class="item-count">${count.toLocaleString(fa?'fa-IR':'en-US')}</span>`
}

// The menu links directly to the sites in the catalog, independently of local filters.
export function navigation(fa=false,reader='') {
  const root=fa?'/fa/':'/'
  const catalog=fa?persian(directory,''):directory
  const groups=catalog.sections.filter(s=>['learning','packages'].includes(s.id))
  const linkClass=reader?'VPNavBarMenuLink':'site-link'
  return `<details class="explore-menu">
    <summary class="${linkClass}">${fa?'کاوش':'Explore'}<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m2 4 4 4 4-4"/></svg></summary>
    <div class="explore-panel">${groups.map(({tab,items})=>`<div>
      <p>${esc(tab)} ${badge(items.length,fa)}</p>
      ${items.map(([name,,,url])=>`<a href="${esc(url)}" target="_self"><img loading="lazy" decoding="async" width="17" height="17" src="/library/marks/${project(url.split('/')[1])}.svg" alt=""><bdi>${esc(name)}</bdi></a>`).join('')}
    </div>`).join('')}</div>
  </details>
  <a class="${linkClass}" href="/system-design${root}interview/" target="_self">${fa?'پرسش‌های مصاحبه':'Interview Q&A'}</a>
  <a class="${linkClass}" href="${root}#about" target="_self">${fa?'دربارهٔ من':'About'}</a>
  ${reader?`<a class="${linkClass}" href="${git}/${reader}">GitHub</a>`:''}`
}

export function header(repo='',langLink='',fa=false) {
  const title=fa?'کتابخانهٔ توسعه‌دهنده':'Developer library'
  return `<a class="skip" href="#topics" target="_self">${fa?'پرش به محتوا':'Skip to content'}</a>
  <header class="mast"><nav class="wrap mast-inner" aria-label="${fa?'ناوبری اصلی':'Main navigation'}">
    <a class="brand" href="${fa?'/fa/':'/'}" target="_self"><img src="/${repo?repo+'/':''}library/marks/${project(repo)}.svg" width="24" height="24" alt="">${title}</a>
    <div class="nav-links">${navigation(fa)}</div>
    <div class="nav-actions">
      <button class="open-search" type="button" aria-label="${fa?'جستجو':'Search'}" aria-haspopup="dialog"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><circle cx="11.25" cy="11.25" r="6.25"/><path d="M15.66 15.66 19 19"/></svg><span class="search-text">${fa?'جستجو':'Search'}</span><kbd dir="ltr" aria-hidden="true"><span>⌘</span>K</kbd></button>
      ${languages(langLink,fa)}
      <a class="study" href="${git}${repo?'/'+repo:''}">GitHub</a>
    </div>
  </nav></header>`
}
export function footer(fa=false) {
  return `<footer class="wrap foot"><a target="_self" href="${fa?'/fa/':'/'}#about">© Ardavan Shamroshan</a><a href="https://ardavanshamroshan.ir/">${fa?'نمونه‌کارها':'Portfolio'} ${fa?'↖':'↗'}</a><button class="switch-theme">${fa?'تغییر پوسته':'Switch theme'}</button><button class="to-top">${fa?'بالای صفحه':'Back to top'} ↑</button></footer>`
}
function featured(fa){
  const cards=[
    ['btree','Database Engineering','Find 40 unpaid invoices','Compare PostgreSQL query plans before and after adding a partial index.','/database-engineering-fundumentals/fundamentals/04-indexing','مهندسی پایگاه داده','۴۰ فاکتور پرداخت‌نشده','برنامهٔ اجرای پرس‌وجو در PostgreSQL را پیش و پس از افزودن ایندکس جزئی مقایسه کنید.'],
    ['modules','System Design','When to split a monolith','Learn which changes justify moving a module into a separate service.','/system-design/design/architecture-styles','طراحی سیستم','چه زمانی یک سرویس را جدا کنیم؟','بررسی کنید چه تغییراتی جداسازی یک ماژول از برنامهٔ یکپارچه را توجیه می‌کند.'],
    ['channels','AI Skills','From mockup to working UI','Turn a reference design into code and check the result on desktop and mobile.','/ai-skills/workflows/ui-pipeline','مهارت‌های AI','از طرح تا رابط کاربری','طرح مرجع را به کد تبدیل کنید و نتیجه را روی رایانه و موبایل بررسی کنید.']
  ]
  return `<section class="featured" aria-labelledby="features-title"><h2 class="section-label" id="features-title"><span class="section-dot" aria-hidden="true"></span>${fa?'درس‌های منتخب':'Featured lessons'} ${badge(cards.length,fa)}</h2>
  <div class="feature-grid">${cards.map(([img,category,name,text,url,ir,heading,excerpt])=>`<article class="feature" data-tone="${project(url.split('/')[1])}"><a target="_self" href="${fa?url.replace(/^(\/(?:system-design|ai-skills))\//,'$1/fa/'):url}">
    <img class="cover" src="/library/${img}.webp" width="960" height="480"
      srcset="/assets/lessons/${img}-240.webp 240w, /assets/lessons/${img}-432.webp 432w, /assets/lessons/${img}-768.webp 768w, /library/${img}.webp 960w"
      sizes="(max-width:760px) 30vw, (max-width:1152px) 33vw, 384px" loading="lazy" decoding="async" alt="">
    <div class="card-copy"><span class="category">${fa?mixedText(ir,esc):esc(category)}</span><h3>${fa?heading:name}</h3>
    <p>${fa?mixedText(excerpt,esc):esc(text)}</p><span class="read">${fa?'مطالعهٔ درس':'Read lesson'}</span></div></a></article>`).join('')}</div></section>`
}
export function home({repo='',title,description,cta,quick,sections,fa=false,about='',heading}) {
  const copy=value=>fa?mixedText(String(value),esc):esc(value)
  const all=fa?'همهٔ موضوعات':'All topics'
  const total=sections.reduce((sum,s)=>sum+s.items.length,0)
  const filterButton=(id,label,count)=>`<button type="button" data-filter="${id}" aria-pressed="${id==='all'}" aria-controls="topics"><span class="filter-label">${copy(label)}</span> ${badge(count,fa)}</button>`
  let n=0
  const id=project(repo)
  const shared='/'+(repo?repo+'/':'')+'library/'
  return `<div class="wrap frame" data-project="${id}">
    ${breadcrumb(repo?ancestry(repo,fa):[],repo?title:fa?'خانه':'Home',fa)}
    <section class="intro">
      <div class="intro-copy">
        <h1${fa && /^[a-z]/i.test(title)?' dir="ltr"':''}>${copy(title)}<span>.</span></h1>
        <p>${copy(description)}</p>
        <a class="browse" target="_self" href="${esc(cta[1])}">${esc(cta[0])}</a>
      </div>
      <div class="plate" aria-hidden="true"><img src="/assets/plates/${id}-512.webp"
        srcset="/assets/plates/${id}-240.webp 240w, /assets/plates/${id}-512.webp 512w"
        sizes="(max-width:580px) 30vw, (max-width:760px) 195px, clamp(220px,22vw,274px)"
        alt="" width="512" height="340" fetchpriority="high" decoding="async"></div>
    </section>
    <nav class="launch" aria-label="${fa?'شروع سریع':'Starting points'}">${quick.map(([name,detail,url],i)=>`<a data-tone="${repo?id:['data','systems','patterns','ai'][i]}" href="${esc(url)}" target="_self">
      ${repo?'':`<img width="23" height="23" alt="" src="${shared}marks/${['data','systems','patterns','ai'][i]}.svg">`}
      <span>${copy(name)}</span><b>${copy(detail)}</b>
    </a>`).join('')}</nav>
    <div class="filters" role="group" aria-label="${all}">
      ${filterButton('all',all,total)}
      ${sections.map(s=>filterButton(s.id,s.tab,s.items.length)).join('')}
    </div>
    ${repo?'':featured(fa)}
    <section class="archive" id="topics" aria-labelledby="archive-title">
      <div class="archive-head">
        <h2 aria-live="polite"><span id="archive-title">${esc(heading||(fa?'فهرست درس‌ها':'Course lessons'))}</span> ${badge(total,fa)}</h2>
        <span>${fa?'به ترتیب مطالعه':'In reading order'} <b aria-hidden="true">↓</b></span>
      </div>
      ${sections.map(({id,name,tab,items})=>`<section class="topic-group" id="${id}" aria-label="${esc(name||tab)}">
        <p class="section-label"><span class="section-dot" aria-hidden="true"></span>${copy(name||tab)} ${badge(items.length,fa)}</p>
        <ol class="topics" start="${n+1}">${items.map(([name,text,tag,url,code],i)=>`<li data-group="${id}" data-tone="${repo?project(repo):project(url.split('/')[1])}"><a target="_self" href="${esc(url)}">
          <span class="sequence">${(++n).toLocaleString(fa?'fa-IR':'en-US',{minimumIntegerDigits:2})}</span><div class="topic-copy"${!i&&id==='learning'?' id="free"':''}><h3>${copy(name)}</h3>
          <p>${copy(text)}</p>${code?`<code>${esc(code)}</code>`:''}</div><span class="group-name">${copy(tag)}</span>
          <span class="row-arrow" aria-hidden="true"></span></a></li>`).join('')}</ol>
      </section>`).join('')}
    </section>
    ${repo?featured(fa):''}${about}
  </div>`
}

export function course(front,base,fa) {
  const f=front.intro, items=front.lessons
  const path=url=>url.startsWith('/')?base+url.slice(1):url
  let offset=0
  const sections=front.groups.map(({name,tab,count},i)=>{
    const rows=items.slice(offset,offset+count).map(x=>[x.title,x.details,tab,path(x.link)])
    offset+=count
    return {id:i?'part-'+i:'lessons',name,tab,items:rows}
  })
  if(offset!==items.length) throw Error('Every lesson must belong to a group')
  const quick=front.shortcuts.map(([a,b,url,icon])=>[a,b,path(url),icon])
  return home({repo:base.split('/').filter(Boolean).pop(),title:f.name,description:f.tagline,cta:[f.actions[0].text,path(f.actions[0].link)],quick,sections,fa})
}
