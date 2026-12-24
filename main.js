const input = document.getElementById('diaryInput')
const saveBtn = document.getElementById('saveBtn')
const listEl = document.getElementById('list')

function loadAll() {
  const raw = localStorage.getItem('jieyou-diary') || '[]'
  return JSON.parse(raw)
}
function saveAll(arr) {
  localStorage.setItem('jieyou-diary', JSON.stringify(arr))
}
function render() {
  const arr = loadAll().reverse()
  listEl.innerHTML = ''
  arr.forEach(d => {
    const div = document.createElement('div')
    div.className = 'item'
    div.innerHTML = `<div class="time">${d.time}</div><div>${d.text}</div>`
    listEl.appendChild(div)
  })
}

saveBtn.onclick = () => {
  const text = input.value.trim()
  if (!text) return
  const arr = loadAll()
  arr.push({
    time: new Date().toLocaleString(),
    text
  })
  saveAll(arr)
  input.value = ''
  render()
}
render()
