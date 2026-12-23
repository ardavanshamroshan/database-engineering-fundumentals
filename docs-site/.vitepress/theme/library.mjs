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

export function header(repo='',langLink='',fa=false) {
  const title=fa?'کتابخانهٔ توسعه‌دهنده':'Developer library'
  const pages=[['learning','Courses','دوره‌ها'],['packages','Packages','بسته‌ها'],['docs','Guides','راهنماها']]
  return `<a class="skip" href="#topics" target="_self">${fa?'پرش به محتوا':'Skip to content'}</a>
  <header class="mast"><nav class="wrap mast-inner" aria-label="${fa?'ناوبری اصلی':'Main navigation'}">
    <a class="brand" href="${fa?'/fa/':'/'}" target="_self"><img src="/${repo?repo+'/':''}library/marks/${project(repo)}.svg" width="24" height="24" alt="">${title}</a>
    <div class="nav-links">${pages.map(([id,en,ir])=>`<a href="${fa?'/fa/':'/'}#${id}" target="_self">${fa?ir:en}</a>`).join('')}</div>
    <div class="nav-actions">
      <button class="open-search" type="button" aria-label="${fa?'جستجو':'Search'}" aria-haspopup="dialog"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><circle cx="11.25" cy="11.25" r="6.25"/><path d="M15.66 15.66 19 19"/></svg><span class="search-text">${fa?'جستجو':'Search'}</span><kbd dir="ltr" aria-hidden="true"><span>⌘</span>K</kbd></button>
      ${languages(langLink,fa)}
      <a class="study" href="${git}${repo?'/'+repo:''}">GitHub</a>
    </div>
  </nav></header>`
}
export function footer(fa=false) {
  return `<footer class="wrap foot"><a target="_self" href="${fa?'/fa/':'/'}#about">© Ardavan Shamroshan</a><a href="https://ardavanshamroshan.ir/">${fa?'نمونه‌کارها':'Portfolio'} ↗</a><button class="switch-theme">${fa?'تغییر پوسته':'Switch theme'}</button><button class="to-top">${fa?'بالای صفحه':'Back to top'} ↑</button></footer>`
}
function featured(fa){
  const cards=[
    ['transactions','Database Engineering','Trace a transfer','Roll back a debit and check both balances.','/database-engineering-fundumentals/fundamentals/02-acid','مهندسی پایگاه داده','انتقال وجه','موجودی دو حساب را بعد از بازگردانی تراکنش بررسی کنید.'],
    ['outbox','System Design','Retry a notification','Reproduce a duplicate delivery with Python and SQLite.','/system-design/labs/notification','طراحی سیستم','ارسال دوبارهٔ یک پیام','ارسال تکراری یک پیام را با پایتون و SQLite آزمایش کنید.'],
    ['refactoring','AI Skills','Review a Laravel change','Find repeated queries in a pull request with Laravel Quality.','/ai-skills/skills/laravel-quality','مهارت‌های AI','بازبینی کد لاراول','با Laravel Quality کوئری‌های تکراری را پیدا کنید.']
  ]
  return `<section class="featured" aria-labelledby="features-title"><h2 class="section-label" id="features-title"><span class="section-dot" aria-hidden="true"></span>${fa?'درس‌های منتخب':'Featured lessons'}</h2>
  <div class="feature-grid">${cards.map(([img,category,name,text,url,ir,heading,excerpt])=>`<article class="feature" data-tone="${project(url.split('/')[1])}"><a target="_self" href="${fa?url.replace(/^(\/(?:system-design|ai-skills))\//,'$1/fa/'):url}">
    <img class="cover" src="/library/${img}.webp" width="960" height="484" loading="lazy" decoding="async" alt="">
    <div class="card-copy"><span class="category">${fa?ir:category}</span><h3>${fa?heading:name}</h3>
    <p>${fa?excerpt:text}</p><span class="read">${fa?'مطالعهٔ درس':'Read lesson'}</span></div></a></article>`).join('')}</div></section>`
}
export function home({repo='',title,description,cta,quick,sections,fa=false,about='',heading}) {
  const all=fa?'همهٔ موضوعات':'All topics'
  let n=0
  const id=project(repo)
  const shared='/'+(repo?repo+'/':'')+'library/'
  return `<div class="wrap frame" data-project="${id}">
    ${breadcrumb(repo?ancestry(repo,fa):[],repo?title:fa?'خانه':'Home',fa)}
    <section class="intro">
      <div class="intro-copy">
        <h1>${esc(title)}<span>.</span></h1>
        <p>${esc(description)}</p>
        <a class="browse" target="_self" href="${esc(cta[1])}">${esc(cta[0])}</a>
      </div>
      <div class="plate" aria-hidden="true"><img src="${shared}plates.webp" alt="" width="1536" height="1024" fetchpriority="high"></div>
    </section>
    <nav class="launch" aria-label="${fa?'شروع سریع':'Starting points'}">${quick.map(([name,detail,url],i)=>`<a data-tone="${repo?id:['data','systems','patterns','ai'][i]}" href="${esc(url)}" target="_self">
      ${repo?'':`<img width="23" height="23" alt="" src="${shared}marks/${['data','systems','patterns','ai'][i]}.svg">`}
      <span>${esc(name)}</span><b>${esc(detail)}</b>
    </a>`).join('')}</nav>
    <div class="filters" role="group" aria-label="${all}">
      <button type="button" data-filter="all" aria-pressed="true">${all}</button>
      ${sections.map(s=>`<button type="button" data-filter="${s.id}" aria-pressed="false">${esc(s.tab)}</button>`).join('')}
    </div>
    <section class="archive" id="topics" aria-labelledby="archive-title">
      <div class="archive-head"><h2 id="archive-title">${esc(heading||(fa?'فهرست درس‌ها':'Course lessons'))}</h2><span>${fa?'به ترتیب مطالعه':'In reading order'} <b aria-hidden="true">↓</b></span></div>
      <ol class="topics">${sections.map(({id,items})=>items.map(([name,text,tag,url,code],i)=>`<li${i===0?' id="'+id+'"':''} data-group="${id}" data-tone="${repo?project(repo):project(url.split('/')[1])}"><a target="_self" href="${esc(url)}">
        <span class="sequence">${String(++n).padStart(2,'0')}</span><div class="topic-copy"${!i&&id==='learning'?' id="free"':''}><h3>${esc(name)}</h3>
        <p>${esc(text)}</p>${code?`<code>${esc(code)}</code>`:''}</div><span class="group-name">${esc(tag)}</span>
        <span class="row-arrow" aria-hidden="true"></span></a></li>`).join('')).join('')}</ol>
    </section>
    ${featured(fa)}${about}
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
