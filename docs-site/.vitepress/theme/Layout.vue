<script setup>
import { readerTrail } from './breadcrumbs.mjs'
import DefaultTheme from 'vitepress/theme'
import { useData, withBase } from 'vitepress'
import { computed, onMounted, onUnmounted, ref, watch, nextTick } from 'vue'
import { header, footer, course, project } from './library.mjs'
import { connect, syncHeading } from './controls.mjs'

const { Layout } = DefaultTheme
const { lang, page, frontmatter, isDark, site, theme } = useData()
const fa = computed(() => lang.value.startsWith('fa'))
const isHome = computed(() => frontmatter.value.layout === 'home')
const base = withBase('/')
const repo = base.split('/').filter(Boolean).pop()
const patternLesson = computed(() => repo==='system-design' && /^(?:fa\/)?design\/(?:design-patterns\.md|principles\.md|gof\/)/.test(page.value.relativePath))
const courseUrl = computed(() => patternLesson.value ? (fa.value?'/designpatterns/fa/':'/designpatterns/') : withBase(fa.value ? '/fa/' : '/'))
const trail = computed(() => readerTrail(repo, withBase(fa.value ? '/fa/' : '/'),
  theme.value.siteTitle || site.value.title, page.value, fa.value, theme.value.sidebar, patternLesson.value))
const alternate = computed(() => {
  if (!site.value.locales?.fa) return ''
  const path = page.value.relativePath.replace(/^fa\//,'').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return withBase((fa.value ? '/' : '/fa/') + path)
})
// Reader tabs always land inside a lesson. Patterns shares the Systems build.
const activeTrack = computed(() => patternLesson.value ? 'patterns' : project(repo))
const tracks = [
  ['data', 'Data', 'داده', '/database-engineering-fundumentals/fundamentals/'],
  ['systems', 'Systems', 'سیستم', '/system-design/labs/notification'],
  ['patterns', 'Patterns', 'الگوها', '/system-design/design/design-patterns'],
  ['ai', 'AI Skills', 'هوش مصنوعی', '/ai-skills/getting-started']
]
function lesson(path) {
  return fa.value ? path.replace(/^\/(system-design|ai-skills)\//,'/$1/fa/') : path
}
function refreshIcon() {
  const links=document.querySelectorAll('head link[rel="icon"],head link[rel="apple-touch-icon"]')
  for(const link of links) {
    const next=link.href.replace(/\/marks\/[a-z]+(?=-|\.)/, '/marks/'+activeTrack.value)
    if(next!==link.href)link.href=next
  }
}
const mobileTarget=ref(null)
let disconnect,media
function positionTabs(){
  mobileTarget.value=media?.matches && !isHome.value ? document.querySelector('.VPLocalNav .container') : null
}
onMounted(() => {
  refreshIcon()
  media=window.matchMedia('(max-width:959px)')
  media.addEventListener('change',positionTabs)
  positionTabs()
  disconnect = connect({
    switchTheme: () => { isDark.value = !isDark.value },
    searchDocs: () => document.querySelector('.VPNavBarSearch button')?.click()
  })
})
watch(()=>page.value.relativePath,()=>nextTick(()=>{positionTabs();refreshIcon();syncHeading()}))
onUnmounted(() => {disconnect?.();media?.removeEventListener('change',positionTabs)})
function closeSidebar(event) {
  if (event.target.closest('.VPSidebar.open a[href]')) document.querySelector('.VPBackdrop')?.click()
}
function choose(event){
  const next=event.target.value
  if(next)location.assign(next)
}
const copied=ref('')
async function copyMarkdown(){
  try{
    const article=document.querySelector('.vp-doc').cloneNode(true)
    article.querySelectorAll('button,.header-anchor,.line-numbers-wrapper,.lang').forEach(el=>el.remove())
    article.querySelectorAll('pre').forEach(el=>el.replaceWith('\n```\n'+el.textContent+'\n```\n'))
    article.querySelectorAll('a[href]').forEach(el=>el.replaceWith('['+el.textContent+']('+el.href+')'))
    article.querySelectorAll('code').forEach(el=>el.replaceWith('`'+el.textContent+'`'))
    article.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(el=>el.prepend('#'.repeat(Number(el.tagName[1]))+' '))
    article.querySelectorAll('li').forEach(el=>el.prepend('- '))
    article.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6').forEach(el=>el.append('\n\n'))
    await navigator.clipboard.writeText(article.textContent.trim())
    copied.value=fa.value?'کپی شد':'Copied'
  }catch{copied.value=fa.value?'کپی نشد':'Copy unavailable'}
  setTimeout(()=>{copied.value=''},1800)
}
</script>

<template>
  <Layout :data-project="activeTrack" :class="{ 'journal-page':isHome, 'pattern-reader':patternLesson }" @click.capture="closeSidebar">
    <template #home-hero-before>
      <div class="journal">
        <div v-html="header(repo,alternate,fa)" />
        <div v-html="course(frontmatter,base,fa)" />
        <div v-html="footer(fa)" />
      </div>
    </template>
    <template #nav-bar-content-before>
      <nav class="VPNavBarMenu library-links" aria-label="Developer library">
        <a class="VPNavBarMenuLink" :href="(fa?'/fa/':'/')+'#learning'" target="_self">{{ fa?'دوره‌ها':'Courses' }}</a>
        <a class="VPNavBarMenuLink" :href="(fa?'/fa/':'/')+'#packages'" target="_self">{{ fa?'بسته‌ها':'Packages' }}</a>
        <a class="VPNavBarMenuLink" :href="(fa?'/fa/':'/')+'#docs'" target="_self">{{ fa?'راهنماها':'Guides' }}</a>
        <a class="VPNavBarMenuLink" :href="'https://github.com/ardavanshamroshan/'+repo">GitHub</a>
      </nav>
    </template>
    <template #nav-bar-content-after>
      <a class="reader-study-link" :href="courseUrl" target="_self">{{ fa?'فهرست درس‌ها':'Course index' }}</a>
    </template>
    <template #doc-before>
      <div class="lang-tabs">
        <Teleport :disabled="!mobileTarget" :to="mobileTarget || 'body'">
          <nav class="reader-doc-controls" aria-label="Courses">
            <a v-for="[key,en,ir,path] in tracks" :key="key" class="reader-track" :data-tone="key"
               :aria-current="activeTrack===key?'page':undefined" target="_self" :href="lesson(path)">{{ fa?ir:en }}</a>
            <label v-if="alternate" class="reader-edition-select">
              <select aria-label="Language" @change="choose"><option value="">{{ fa?'فارسی':'English' }}</option><option :value="alternate">{{ fa?'English':'فارسی' }}</option></select>
            </label>
          </nav>
        </Teleport>
      </div>
      <div v-html="trail" />
    </template>
    <template #not-found>
      <main class="missing-page"><div v-html="trail" /><h1>404</h1>
        <a :href="courseUrl">{{ fa?'فهرست درس‌ها':'Course index' }}</a>
      </main>
    </template>
    <template #aside-outline-before>
      <button class="reader-markdown" @click="copyMarkdown">{{ copied || (fa?'کپی مارک‌داون':'Copy as markdown') }}</button>
    </template>
  </Layout>
</template>
