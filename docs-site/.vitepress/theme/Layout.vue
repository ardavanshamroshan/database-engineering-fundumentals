<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData, withBase } from 'vitepress'
import { computed, onMounted, onUnmounted } from 'vue'
import { header, footer, course } from './library.mjs'
import { connect } from './controls.mjs'

const { Layout } = DefaultTheme
const { lang, page, frontmatter, isDark, site } = useData()
const fa = computed(() => lang.value.startsWith('fa'))
const base = withBase('/')
const repo = base.split('/').filter(Boolean).pop()
const alternate = computed(() => {
  if (!site.value.locales?.fa) return ''
  const path = page.value.relativePath.replace(/^fa\//,'').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return withBase((fa.value ? '/' : '/fa/') + path)
})
let disconnect
onMounted(() => {
  disconnect = connect({
    switchTheme: () => { isDark.value = !isDark.value },
    searchDocs: () => document.querySelector('.VPNavBarSearch button')?.click()
  })
})
onUnmounted(() => disconnect?.())
function closeSidebar(event) {
  if (event.target.closest('.VPSidebar.open a[href]')) document.querySelector('.VPBackdrop')?.click()
}
</script>

<template>
  <Layout @click.capture="closeSidebar">
    <template #layout-top><div v-html="header(repo,alternate,fa)" /></template>
    <template #home-hero-before><div v-html="course(frontmatter,base,fa)" /></template>
    <template #doc-before>
      <a class="reader-back" :href="withBase(fa ? '/fa/' : '/')">{{ fa ? '→ فهرست درس‌ها' : '← Course overview' }}</a>
    </template>
    <template #home-features-after><div v-html="footer(fa)" /></template>
  </Layout>
</template>
