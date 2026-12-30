const root = document.documentElement

try {
  if (localStorage.getItem("theme") === "dark") root.dataset.theme = "dark"
} catch {}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".theme")
  const isDark = () => root.dataset.theme === "dark"
  const update = () => button.setAttribute("aria-checked", isDark())

  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark"
    update()
    try { localStorage.setItem("theme", root.dataset.theme) } catch {}
  })
  update()
  button.hidden = false
})
