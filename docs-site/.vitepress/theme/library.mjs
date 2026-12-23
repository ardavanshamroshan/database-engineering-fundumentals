// Canonical template in ardavanshamroshan.github.io/template. No runtime framework dependency.
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const git = 'https://github.com/ardavanshamroshan'
const mark = 'M3 5.5c3-1 6-.8 9 1.5 3-2.3 6-2.5 9-1.5v13c-3-1-6-.8-9 1.5-3-2.3-6-2.5-9-1.5zM12 7v13'
const icons = [
  'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  'M8 3h8v6H8zM3 15h7v6H3zM14 15h7v6h-7zM12 9v3m-6 3v-3h12v3',
  'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  'M9 3c0 5-2 8-7 9 5 1 7 4 7 9 1-5 3-8 8-9-5-1-7-4-8-9ZM19 2v6m-3-3h6m-3 11v5m-2.5-2.5h5',
  'M9 6l-6 6 6 6m6-12 6 6-6 6',mark,
  'M3 12l6 6L21 6', 'M4 5h16v14H4zM4 9h16M9 9v10',
  'M12 3 3 7v5c0 5 6 8 9 9 3-1 9-4 9-9V7zM8 12l3 3 5-6',
]
const svg = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const globe = svg('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18')
const moon = svg('M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z')
const sun = svg('M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4')
const search = svg('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6')
const menu = svg('M4 7h16M4 12h16M4 17h16')
export function header(repo='',langLink='',fa=false) {
  const title = fa ? 'کتابخانهٔ توسعه‌دهنده' : 'Developer library'
  const pages = [['learning','Courses','دوره‌ها'],['packages','Packages','بسته‌ها'],['docs','Guides','راهنماها'],['about','About','درباره']]
  const langs = langLink ? [[langLink,fa?'English':'فارسی']] : [['/system-design/fa/','طراحی سیستم'],['/ai-skills/fa/','مهارت‌های AI'],['/pydd/fa/','pydd · فارسی'],['/pydump/fa/','pydump · فارسی']]
  return `<header class="dl-nav dl" dir="${fa?'rtl':'ltr'}"><div class="dl-wrap dl-bar">
    <a class="dl-brand" href="/" target="_self">${svg(mark)}${title}</a>
    <nav id="dl-links" aria-label="Sections">${pages.map(([id,en,ir])=>`<a href="/#${id}" target="_self">${fa?ir:en}</a>`).join('')}</nav>
    <button class="dl-find" aria-label="Search">${search}<span>${fa?'جستجو':'Search'}</span><kbd>/</kbd></button>
    <details class="dl-languages"><summary aria-label="Languages" title="Languages">${globe}</summary><div>${langs.map(([href,t])=>`<a target="_self" href="${esc(href)}">${t}</a>`).join('')}</div></details>
    <button class="dl-theme" aria-label="Toggle color theme">${moon}${sun}</button>
    <a class="dl-git" href="${git}${repo?'/'+repo:''}">GitHub ↗</a>
    <button class="dl-menu" aria-label="Menu" aria-expanded="false" aria-controls="dl-links">${menu}</button>
  </div></header>`
}
export function footer(fa=false) {
  return `<footer class="dl dl-foot dl-wrap"><a target="_self" href="/#about">© Ardavan Shamroshan</a><a href="https://ardavanshamroshan.ir/">${fa?'نمونه‌کارها':'Portfolio'} ↗</a><button class="dl-up">${fa?'بالای صفحه':'Back to top'} ↑</button></footer>`
}
export function home({title,description,cta,quick,sections,fa=false}) {
  const arrow=fa?'↖':'↗'
  return `<div class="dl dl-home dl-wrap" dir="${fa?'rtl':'ltr'}">
   <section id="home" class="dl-hero">
    <h1>${esc(title)}<span>.</span></h1>
    <div><p>${esc(description)}</p><a class="dl-cta" target="_self" href="${esc(cta[1])}">${esc(cta[0])} <span>↓</span></a></div>
   </section>
   <nav class="dl-quick" aria-label="Shortcuts">${quick.map(([name,detail,url,icon])=>`
    <a href="${esc(url)}" target="_self">${svg(icons[icon])}<span>${esc(name)}</span><strong>${esc(detail)} ${arrow}</strong></a>`).join('')}
   </nav>
   <div class="dl-tabs" role="group" aria-label="Filter">
    <button data-filter="all" aria-pressed="true">${fa?'همه':'All topics'}</button>
    ${sections.map(s=>`<button data-filter="${s.id}" aria-pressed="false">${esc(s.tab)}</button>`).join('')}
   </div>
   ${sections.map(({id,name,items})=>`<section class="dl-group" id="${id}">
    ${id==='learning'?'<span id="free"></span>':''}
    <header><h2>${esc(name)}</h2><small>${fa?'به ترتیب مطالعه':'In reading order'} ↓</small></header>
    <ol>${items.map(([heading,text,tag,url,code],i)=>`<li><a class="dl-entry" target="_self" href="${esc(url)}">
      <small aria-hidden="true">${String(i+1).padStart(2,'0')}</small>
      <div><h3>${esc(heading)}</h3><p>${esc(text)}</p>${code?`<code>${esc(code)}</code>`:''}</div>
      <small>${esc(tag)}</small><span aria-hidden="true">${arrow}</span>
    </a></li>`).join('')}</ol>
   </section>`).join('')}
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
  return home({title:f.name,description:f.tagline,cta:[f.actions[0].text,path(f.actions[0].link)],quick,sections,fa})
}
