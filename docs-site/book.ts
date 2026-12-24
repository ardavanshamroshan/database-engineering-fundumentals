import free from './access/free-paths.json'
const repo = 'https://github.com/ardavanshamroshan/database-engineering-fundumentals'
const titles = ['Syllabus', 'Transfers and ACID', 'Indexing', 'Concurrency', 'Replication', 'Course updates']
const sidebar = free.paths.slice(1).map((link, i) => ({ text: titles[i], link }))
const nav = [{ text: 'Free labs', link: '/fundamentals/' }, { text: 'GitHub', link: repo }]

export default {
  title: 'Database Engineering', description: 'Run PostgreSQL labs on transactions, indexes, concurrency and replication.', sidebar, nav
}
