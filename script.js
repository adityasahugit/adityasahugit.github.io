// All articles and project links are present in HTML, even without scripting.
const menu = document.querySelector('.hamburger')
const nav = document.querySelector('nav')
function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
const filters = document.querySelector('.filters')
const cards = [...document.querySelectorAll('.post')]
const toggle = document.querySelector('#viewall')
const statusLine = document.querySelector('#count')
const initial = 3
let expanded = false
const sources = { nv:'nvidia', hf:'huggingface', sy:'synaptics' }
const url = new URL(location.href)
let source = Object.keys(sources).find(key => sources[key] === url.searchParams.get('publisher')) || 'all'
function updatePublisherLink() {
  if (!['https:', 'http:'].includes(location.protocol)) return
  const path = new URL(location.href)
  if (source === 'all') path.searchParams.delete('publisher')
  else path.searchParams.set('publisher', sources[source])
  path.hash = 'writing'
  history.replaceState(null, '', path)
}
function setArticles() {
  let total = 0
  let shown = 0
  for (const card of cards) {
    const match = source === 'all' || source === card.dataset.publisher
    if (match) total++
    card.hidden = !match || (!expanded && total > initial)
    if (!card.hidden) shown++
  }
  for (const b of filters.children) b.setAttribute('aria-pressed', String(b.dataset.source === source))
  toggle.parentElement.hidden = total <= initial
  toggle.setAttribute('aria-expanded', String(expanded))
  toggle.querySelector('span').textContent = expanded ? 'Show fewer articles' : 'View all ' + total + ' articles'
  statusLine.textContent = 'Showing ' + shown + ' of ' + total + ' articles.'
}
filters.hidden = false
filters.addEventListener('click', e => {
  const choice = e.target.closest('button')
  if (!choice) return
  source = choice.dataset.source
  updatePublisherLink()
  expanded = false
  setArticles()
})
toggle.addEventListener('click', () => {
  expanded = !expanded
  setArticles()
  if (!expanded) document.querySelector('#writing').scrollIntoView()
  else {
    cards[initial].querySelector('a').focus({preventScroll:true})
    cards[initial].scrollIntoView({block:'start'})
  }
})
setArticles()
const projectFilters = document.querySelector('.project-filters')
const projects = [...document.querySelectorAll('.project')]
const projectStatus = document.getElementById('project-count')
function showProjects(category) {
  let total = 0
  for (const project of projects) {
    project.hidden = !(category === 'all' || project.dataset.category === category ||
      project.dataset.topics?.split(' ').includes(category))
    if (!project.hidden) total++
  }
  for (const button of projectFilters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.show === category))
  }
  projectStatus.textContent = 'Showing ' + total + ' of ' + projects.length + ' projects.'
}
const selection = url.searchParams.get('projects')
showProjects([...projectFilters.children].some(b => b.dataset.show === selection) ? selection : 'all')
projectFilters.hidden = false
projectFilters.addEventListener('click', e => {
  const choice = e.target.closest('button')
  if (!choice) return
  const category = choice.dataset.show
  showProjects(category)
  if (location.protocol === 'file:') return
  const path = new URL(location.href)
  if (category === 'all') path.searchParams.delete('projects')
  else path.searchParams.set('projects', category)
  path.hash = 'projects'
  history.replaceState(null, '', path)
})

const navItems = [...nav.querySelectorAll('a')]
const sections = [...document.querySelectorAll('main > section[id]')]
function highlight() {
  const y = window.scrollY + window.innerHeight * .36
  const current = sections.findLast(s => s.offsetTop <= y)
  navItems.forEach(el => {
    if (current && el.hash === '#' + current.id) el.setAttribute('aria-current','location')
    else el.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',highlight,{passive:true})
window.addEventListener('resize', highlight)
highlight()
document.querySelector('#year').textContent = new Date().getFullYear()
