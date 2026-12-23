<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
const { frontmatter, lang } = useData()
const fa = computed(() => lang.value.startsWith('fa'))
const intro = computed(() => frontmatter.value.intro)
const href = (path: string) => path.startsWith('/') ? withBase(path) : path
</script>

<template>
  <div v-if="intro" class="course-path" :dir="fa ? 'rtl' : 'ltr'">
    <div class="path-intro">
      <a class="path-return" href="https://ardavanshamroshan.github.io/#learning">{{ fa ? '→ دوره‌های رایگان' : '← Free GitHub courses' }}</a>
      <h1>{{ intro.name }}<span>.</span></h1>
      <div class="path-lead">
        <p>{{ intro.tagline }}</p>
        <a class="path-action" :href="href(intro.actions[0].link)">{{ intro.actions[0].text }} <span>{{ fa ? '←' : '→' }}</span></a>
      </div>
    </div>
    <div class="path-links">
      <a v-for="action in intro.actions.slice(1)" :key="action.link" :href="href(action.link)">{{ action.text }} ↗</a>
      <a href="#lessons">{{ fa ? 'فهرست درس‌ها' : 'All lessons' }} ↓</a>
    </div>
    <header id="lessons"><h2>{{ intro.text }}</h2><small>{{ fa ? 'به ترتیب مطالعه' : 'In reading order' }} ↓</small></header>
    <ol>
      <li v-for="(lesson,i) in frontmatter.lessons" :key="lesson.link">
        <a :href="href(lesson.link)">
          <small aria-hidden="true">{{ String(Number(i)+1).padStart(2, '0') }}</small>
          <div><h3>{{ lesson.title }}</h3><p>{{ lesson.details }}</p></div>
          <span aria-hidden="true">{{ fa ? '↖' : '↗' }}</span>
        </a>
      </li>
    </ol>
  </div>
</template>
