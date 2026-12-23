import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import Layout from './Layout.vue'
import './paths.css'

export default {
  extends: DefaultTheme,
  Layout,
} satisfies Theme
