import { defineConfig } from 'vitepress'
import free from '../access/free-paths.json'

const repo = 'https://github.com/ardavanshamroshan/database-engineering-fundumentals'
const base = process.env.DOCS_BASE || '/database-engineering-fundumentals/'
const titles = ['Syllabus', 'Transfers and ACID', 'Indexing', 'Concurrency', 'Replication', 'Course updates']
const sidebar = free.paths.slice(1).map((link, i) => ({ text: titles[i], link }))
const nav = [{ text: 'Free labs', link: '/fundamentals/' }, { text: 'GitHub', link: repo }]

export default defineConfig({
  lang: 'en-US',
  title: 'Database Engineering',
  description: 'Run PostgreSQL labs on transactions, indexes, concurrency and replication.',
  base,
  outDir: '../docs',
  appearance: 'light',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,

  markdown: {
    theme: {
      light: 'github-light-high-contrast',
      dark: 'github-dark',
    },
    lineNumbers: true,
  },

  head: [
    ['link', { rel: 'stylesheet', href: `${base}library/reader-theme.css?v=answers` }],
    ['link', { rel: 'stylesheet', href: `${base}library/library.css?v=compact` }],
    ['link', { rel: 'stylesheet', href: `${base}library/compact.css?v=directory` }],
    ['link', { rel: 'icon', href: `${base}library/marks/data-32.png`, sizes:'32x32', type:'image/png' }],
    ['link', { rel: 'icon', href: `${base}library/marks/data.svg`, sizes:'any', type:'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}library/marks/data-180.png` }],
    ['meta', { name: 'theme-color', content: '#ba3021' }],
  ],

  themeConfig: {
    logo: '/library/marks/data.svg',
    siteTitle: 'Database Engineering',
    nav,
    sidebar,
    socialLinks: [{ icon: 'github', link: repo }],
    search: {
      provider: 'local',
      options: {
        disableQueryPersistence: true,
        detailedView: true,
      },
    },
    outline: {
      level: [2, 3],
      label: 'On this page',
    },
    footer: {
      message:
        'Built by <a href="https://ardavanshamroshan.ir" target="_blank" rel="noopener">Ardavan ShamRoshan</a> · <a href="https://github.com/ardavanshamroshan" target="_blank" rel="noopener">GitHub</a>',
      copyright: 'Database Engineering Fundamentals — free to learn and share',
    },
  },
})
