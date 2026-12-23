// The same ordered trail is rendered at build time for static, Vue and MkDocs pages.
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const packages = ['filament-file-explorer','pydd','pydump']

export function ancestry(repo,fa) {
  const root=fa?'/fa/':'/'
  const links = [[fa?'کتابخانهٔ توسعه‌دهنده':'Developer library',root]]
  if (repo) links.push(packages.includes(repo)
    ? [fa?'بسته‌ها':'Packages',root+'#packages']
    : [fa?'دوره‌ها':'Courses',root+'#learning'])
  return links
}

export function breadcrumb(parents,title,fa=false) {
  const links=parents.map(([label,url]) =>
    `<li><a href="${escape(url)}" target="_self"><bdi>${escape(label)}</bdi></a></li>`).join('')
  return `<nav class="path-trail" dir="${fa?'rtl':'ltr'}" aria-label="${fa?'مسیر راهنما':'Breadcrumb'}"><ol>${links}<li aria-current="page"><bdi>${escape(title)}</bdi></li></ol></nav>`
}

export function readerTrail(repo,home,name,page,fa,sidebar,patterns) {
  const t=(en,ir)=>fa?ir:en
  const path=page.relativePath.replace(/^fa\//,'').replace(/\.md$/,'')
  const parents=ancestry(repo,fa)
  parents.push([name,home])
  const add=(en,ir,path)=>parents.push([t(en,ir),home+path])
  let title=page.isNotFound?t('Page not found','صفحه پیدا نشد'):page.title
  if(page.isNotFound)return breadcrumb(parents,title,fa)
  if (repo==='database-engineering-fundumentals' && path.startsWith('fundamentals/') && path!=='fundamentals/index') {
    add('Labs','آزمایش‌ها','fundamentals/')
  }
  if (repo==='system-design') {
    if (patterns) {
      // The standalone course index and its bilingual reader have different URLs.
      parents.push([t('Design Patterns','الگوهای طراحی'),fa?'/designpatterns/fa/':'/designpatterns/'])
      if (path==='design/design-patterns') title=t('Overview','مرور کلی')
      if (path.startsWith('design/gof/') && path!=='design/gof/index') {
        add('GoF & SOLID catalog','فهرست الگوها و SOLID','design/gof/')
        if (path.startsWith('design/gof/solid/')) add('SOLID','SOLID','design/gof/#solid')
        if (path.startsWith('design/gof/creational/')) add('Creational patterns','الگوهای سازنده','design/gof/#creational')
      }
    } else if (/^(labs|database)\//.test(path)) {
      add('Reliability','قابلیت اطمینان','#lessons')
    } else if (/^(fundamentals|design)\//.test(path)) {
      add('Design','طراحی','#part-1')
      if (path==='fundamentals/big-o') add('Algorithm analysis','تحلیل الگوریتم','fundamentals/algorithm-analysis')
    } else if (path==='resources/references') {
      add('Interview Q&A','بانک پرسش و پاسخ','interview/')
    } else if (path==='handbook/index') add('Patterns and services','الگوها و سرویس‌ها','#part-2')
  }
  if (repo==='ai-skills') {
    const [section,slug]=path.split('/')
    if (section==='workflows') add('Workflows','گردش کار','#part-1')
    if (['workflows','rules','plugins'].includes(section)) title=title.replace(/^[^:：]+[:：]\s*/,'')
    if (section==='plugins' && slug!=='index') add('Plugins','پلاگین‌ها','plugins/')
    if (section==='rules' || section==='skills') {
      // Use the same groups as the localized skill catalog, including new skills.
      const group=sidebar.flatMap(item=>item.items||[]).find(group=>
        group.items?.some(item=>item.link?.endsWith('/'+path)))
      if(section==='skills' && !group) add('Skills','مهارت‌ها','#lessons')
      else add('Catalog','کاتالوگ','catalog')
      if(group && group.text.toLowerCase()!==title.toLowerCase()) {
        const id=group.text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
        parents.push([group.text,home+'catalog#'+id])
      }
      if(section==='rules') add('Rules','قوانین','catalog#'+t('rules-not-skills','قوانین-rules'))
    }
  }
  return breadcrumb(parents,title,fa)
}
