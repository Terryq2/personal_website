// Keep bookmarks to the former single-page sections working.
function followBookmark() {
  const section = location.hash.slice(1)
  if (document.querySelector('.home') && ['research', 'projects', 'experience'].includes(section)) {
    location.replace(section + '.html')
  }
}
followBookmark()
window.addEventListener('hashchange', followBookmark)

const theme = document.querySelector('.theme')
function setDark(dark) {
  document.documentElement.classList.toggle('dark', dark)
  theme.textContent = dark ? 'Light mode' : 'Dark mode'
}
theme.hidden = false
theme.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark')
  setDark(dark)
  localStorage.theme = dark ? 'dark' : 'light'
})
setDark(localStorage.theme === 'dark')
window.addEventListener('pageshow', () => setDark(localStorage.theme === 'dark'))
