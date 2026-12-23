<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData, withBase } from 'vitepress'
import { computed, onMounted, onUnmounted, ref, watch, nextTick } from 'vue'
import { header, footer, course } from './library.mjs'
import { connect } from './controls.mjs'

const { Layout } = DefaultTheme
const { lang, page, frontmatter, isDark, site, theme } = useData()
const fa = computed(() => lang.value.startsWith('fa'))
const isHome = computed(() => frontmatter.value.layout === 'home')
const base = withBase('/')
const repo = base.split('/').filter(Boolean).pop()
const courseUrl = computed(() => withBase(fa.value ? '/fa/' : '/'))
const alternate = computed(() => {
  if (!site.value.locales?.fa) return ''
  const path = page.value.relativePath.replace(/^fa\//,'').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return withBase((fa.value ? '/' : '/fa/') + path)
})
const tracks=[['/database-engineering-fundumentals/','Data','داده'],['/system-design/','Systems','سیستم'],['/designpatterns/','Patterns','الگوها'],['/ai-skills/','AI Skills','هوش مصنوعی']]
const mobileTarget=ref(null)
let disconnect,media
function positionTabs(){
  mobileTarget.value=media?.matches && !isHome.value ? document.querySelector('.VPLocalNav .container') : null
}
onMounted(() => {
  media=window.matchMedia('(max-width:959px)')
  media.addEventListener('change',positionTabs)
  positionTabs()
  disconnect = connect({
    switchTheme: () => { isDark.value = !isDark.value },
    searchDocs: () => document.querySelector('.VPNavBarSearch button')?.click()
  })
})
watch(()=>page.value.relativePath,()=>nextTick(positionTabs))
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
  <Layout :class="{ 'journal-page':isHome }" @click.capture="closeSidebar">
    <template #home-hero-before>
      <div class="journal">
        <div v-html="header(repo,alternate,fa)" />
        <div v-html="course(frontmatter,base,fa)" />
        <div v-html="footer(fa)" />
      </div>
    </template>
    <template #nav-bar-content-before>
      <nav class="VPNavBarMenu library-links" aria-label="Developer library">
        <a class="VPNavBarMenuLink" href="/#learning" target="_self">{{ fa?'دوره‌ها':'Courses' }}</a>
        <a class="VPNavBarMenuLink" href="/#packages" target="_self">{{ fa?'بسته‌ها':'Packages' }}</a>
        <a class="VPNavBarMenuLink" href="/#docs" target="_self">{{ fa?'راهنماها':'Guides' }}</a>
        <a class="VPNavBarMenuLink" :href="'https://github.com/ardavanshamroshan/'+repo">GitHub</a>
      </nav>
    </template>
    <template #nav-bar-content-after>
      <a class="reader-study-link" :href="courseUrl">{{ fa?'فهرست درس‌ها':'Course index' }}</a>
    </template>
    <template #doc-before>
      <div class="lang-tabs">
        <Teleport :disabled="!mobileTarget" :to="mobileTarget || 'body'">
          <nav class="reader-doc-controls" aria-label="Courses">
            <a v-for="[path,en,ir] in tracks" :key="path" class="reader-track" :aria-current="base===path?'page':undefined" target="_self" :href="fa&&['/system-design/','/ai-skills/'].includes(path)?path+'fa/':path">{{ fa?ir:en }}</a>
            <label v-if="alternate" class="reader-edition-select">
              <select aria-label="Language" @change="choose"><option value="">{{ fa?'فارسی':'English' }}</option><option :value="alternate">{{ fa?'English':'فارسی' }}</option></select>
            </label>
          </nav>
        </Teleport>
      </div>
      <nav class="library-crumb" aria-label="Breadcrumb"><ol>
        <li><a href="/" target="_self">{{ fa?'کتابخانهٔ توسعه‌دهنده':'Developer library' }}</a></li>
        <li><a :href="courseUrl">{{ theme.siteTitle || site.title }}</a></li>
        <li aria-current="page">{{ page.title }}</li>
      </ol></nav>
    </template>
    <template #aside-outline-before>
      <button class="reader-markdown" @click="copyMarkdown">{{ copied || (fa?'کپی مارک‌داون':'Copy as markdown') }}</button>
    </template>
  </Layout>
</template>
