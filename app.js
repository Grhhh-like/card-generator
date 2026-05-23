// State
let currentSize = 'wechat'
let currentTemplate = 0
let currentColor = 0
let currentTextColor = '#FFFFFF'
let currentAlign = 'center'
let customBgDataUrl = null
let saveTimer = null

// DOM
const $ = id => document.getElementById(id)
const canvas = $('cardCanvas')
const bg = $('cardBg')
const content = $('cardContent')
const decoration = $('cardDecoration')

// Init
function init() {
  renderSizeButtons()
  renderTemplateGrid()
  renderColorGrid()
  renderTextColorGrid()
  bindEvents()
  applyTemplate()
  applySize()
  loadHistory()
}

// Toast
function showToast(msg, duration = 2000) {
  const toast = $('toast')
  toast.textContent = msg
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), duration)
}

// Size buttons
function renderSizeButtons() {
  const btns = document.querySelectorAll('.size-btn')
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      currentSize = btn.dataset.size
      applySize()
    })
  })
}

function applySize() {
  const s = SIZES[currentSize]
  const wrapper = document.querySelector('.preview-wrapper')
  const maxW = wrapper.clientWidth - 64
  const maxH = 600
  const scale = Math.min(maxW / s.w, maxH / s.h, 1)
  canvas.style.width = s.w + 'px'
  canvas.style.height = s.h + 'px'
  canvas.style.transform = `scale(${scale})`
  canvas.style.transformOrigin = 'center center'
  // 切换尺寸后恢复自定义背景图
  if (canvas._customBg && customBgDataUrl) {
    bg.style.backgroundImage = `url(${customBgDataUrl})`
    bg.style.backgroundSize = 'cover'
    bg.style.backgroundPosition = 'center'
  }
}

// Template grid
function renderTemplateGrid() {
  const grid = $('templateGrid')
  grid.innerHTML = ''
  TEMPLATES.forEach((t, i) => {
    const div = document.createElement('div')
    div.className = 'template-thumb' + (i === 0 ? ' active' : '')
    div.style.background = COLOR_SCHEMES[currentColor].thumbnail
    div.innerHTML = `<span class="template-name">${t.name}</span>`
    div.addEventListener('click', () => {
      document.querySelectorAll('.template-thumb').forEach(d => d.classList.remove('active'))
      div.classList.add('active')
      currentTemplate = i
      applyTemplate()
    })
    grid.appendChild(div)
  })
}

// Color grid
function renderColorGrid() {
  const grid = $('colorGrid')
  grid.innerHTML = ''
  COLOR_SCHEMES.forEach((c, i) => {
    const div = document.createElement('div')
    div.className = 'color-swatch' + (i === 0 ? ' active' : '')
    div.style.background = c.thumbnail
    div.title = c.name
    div.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach(d => d.classList.remove('active'))
      div.classList.add('active')
      currentColor = i
      customBgDataUrl = null
      canvas._customBg = false
      bg.style.backgroundImage = ''
      $('uploadArea').classList.remove('has-image')
      $('uploadArea').querySelector('.upload-icon') && ($('uploadArea').querySelector('.upload-icon').style.display = '')
      $('clearBgBtn').style.display = 'none'
      applyTemplate()
      document.querySelectorAll('.template-thumb').forEach(t => {
        t.style.background = c.thumbnail
      })
    })
    grid.appendChild(div)
  })
}

// Text color grid
function renderTextColorGrid() {
  const grid = $('textColorGrid')
  grid.innerHTML = ''
  TEXT_COLORS.forEach((c, i) => {
    const div = document.createElement('div')
    div.className = 'text-color-btn' + (i === 0 ? ' active' : '')
    div.style.background = c.value
    div.title = c.name
    if (c.value === '#FFFFFF' || c.value === '#FFF8E7' || c.value === '#FFEAA7' || c.value === '#DFE6E9' || c.value === '#FFB8D0' || c.value === '#A8E6CF') {
      div.style.border = '2px solid #E0E0E0'
    }
    div.addEventListener('click', () => {
      document.querySelectorAll('.text-color-btn').forEach(d => d.classList.remove('active'))
      div.classList.add('active')
      currentTextColor = c.value
      applyTextColor()
    })
    grid.appendChild(div)
  })
}

function applyTextColor() {
  $('previewTitle').style.color = currentTextColor
  $('previewSubTitle').style.color = currentTextColor
  $('previewAuthor').style.color = currentTextColor
  $('previewAuthor').style.opacity = '0.7'
}

// Apply template
function applyTemplate() {
  const tpl = TEMPLATES[currentTemplate]
  const color = COLOR_SCHEMES[currentColor].gradient
  tpl.apply(canvas, bg, decoration, color)
  // 自定义背景图优先：模板可能通过 shorthand 覆盖了 backgroundImage
  if (canvas._customBg && customBgDataUrl) {
    bg.style.backgroundImage = `url(${customBgDataUrl})`
    bg.style.backgroundSize = 'cover'
    bg.style.backgroundPosition = 'center'
  }
}

// Background image upload
function handleBgUpload(file) {
  if (!file || !file.type.startsWith('image/')) return
  const reader = new FileReader()
  reader.onload = (e) => {
    customBgDataUrl = e.target.result
    canvas._customBg = true
    bg.style.background = 'none'
    bg.style.backgroundImage = `url(${customBgDataUrl})`
    bg.style.backgroundSize = 'cover'
    bg.style.backgroundPosition = 'center'
    applyTemplate()

    const area = $('uploadArea')
    area.classList.add('has-image')
    // Show preview
    const existing = area.querySelector('img')
    if (existing) existing.remove()
    const img = document.createElement('img')
    img.src = customBgDataUrl
    const icon = area.querySelector('.upload-icon')
    const text = area.querySelector('.upload-text')
    const hint = area.querySelector('.upload-hint')
    if (icon) icon.style.display = 'none'
    if (text) text.textContent = '点击更换背景图'
    if (hint) hint.style.display = 'none'
    area.appendChild(img)
    $('clearBgBtn').style.display = 'block'
    showToast('背景图已应用')
  }
  reader.readAsDataURL(file)
}

// Text bindings
function bindEvents() {
  $('mainTitle').addEventListener('input', e => {
    $('previewTitle').textContent = e.target.value || '标题'
    saveHistory()
  })
  $('subTitle').addEventListener('input', e => {
    $('previewSubTitle').textContent = e.target.value
    $('previewSubTitle').style.display = e.target.value ? 'block' : 'none'
    saveHistory()
  })
  $('author').addEventListener('input', e => {
    $('previewAuthor').textContent = e.target.value
    $('previewAuthor').style.display = e.target.value ? 'block' : 'none'
    saveHistory()
  })

  // Title size
  $('titleSize').addEventListener('input', e => {
    const val = e.target.value
    $('titleSizeVal').textContent = val + 'px'
    $('previewTitle').style.fontSize = val + 'px'
    saveHistory()
  })

  // Text align
  document.querySelectorAll('.align-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.align-btn').forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      currentAlign = btn.dataset.align
      content.style.alignItems = currentAlign
      content.style.textAlign = currentAlign === 'flex-start' ? 'left' : currentAlign === 'flex-end' ? 'right' : 'center'
      saveHistory()
    })
  })

  // Background upload
  const uploadArea = $('uploadArea')
  const bgUpload = $('bgUpload')

  uploadArea.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG') return
    bgUpload.click()
  })
  uploadArea.addEventListener('dragover', e => {
    e.preventDefault()
    uploadArea.style.borderColor = 'var(--primary)'
    uploadArea.style.background = '#F3F0FF'
  })
  uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = ''
    uploadArea.style.background = ''
  })
  uploadArea.addEventListener('drop', e => {
    e.preventDefault()
    uploadArea.style.borderColor = ''
    uploadArea.style.background = ''
    if (e.dataTransfer.files.length) handleBgUpload(e.dataTransfer.files[0])
  })
  bgUpload.addEventListener('change', e => {
    if (e.target.files.length) handleBgUpload(e.target.files[0])
  })

  // Clear background
  $('clearBgBtn').addEventListener('click', (e) => {
    e.stopPropagation()
    customBgDataUrl = null
    canvas._customBg = false
    bg.style.backgroundImage = ''
    applyTemplate()
    const area = $('uploadArea')
    area.classList.remove('has-image')
    const img = area.querySelector('img')
    if (img) img.remove()
    const icon = area.querySelector('.upload-icon')
    const text = area.querySelector('.upload-text')
    const hint = area.querySelector('.upload-hint')
    if (icon) icon.style.display = ''
    if (text) text.textContent = '点击或拖拽上传背景图'
    if (hint) hint.style.display = ''
    $('clearBgBtn').style.display = 'none'
    showToast('已恢复默认背景')
  })

  // Download
  $('downloadBtn').addEventListener('click', downloadCard)

  // Resize
  window.addEventListener('resize', applySize)
}

// Download as PNG
async function downloadCard() {
  const btn = $('downloadBtn')
  const origHTML = btn.innerHTML
  btn.textContent = '生成中...'
  btn.disabled = true

  try {
    const origTransform = canvas.style.transform
    canvas.style.transform = 'none'

    const target = await html2canvas(canvas, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
      logging: false,
      width: canvas.offsetWidth,
      height: canvas.offsetHeight
    })

    canvas.style.transform = origTransform

    const link = document.createElement('a')
    const size = SIZES[currentSize]
    link.download = `封面卡片_${size.label}_${Date.now()}.png`
    link.href = target.toDataURL('image/png')
    link.click()
    showToast('图片已下载')
  } catch (err) {
    showToast('下载失败，请重试')
    console.error(err)
  }

  btn.innerHTML = origHTML
  btn.disabled = false
}

// localStorage history
function saveHistory() {
  clearTimeout(saveTimer)
  saveTimer = setTimeout(_saveHistory, 300)
}

function _saveHistory() {
  const state = {
    size: currentSize,
    template: currentTemplate,
    color: currentColor,
    textColor: currentTextColor,
    align: currentAlign,
    title: $('mainTitle').value,
    subTitle: $('subTitle').value,
    author: $('author').value,
    titleSize: $('titleSize').value
  }
  try {
    localStorage.setItem('cardgen_state', JSON.stringify(state))
  } catch (e) { /* ignore */ }
}

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem('cardgen_state'))
    if (!saved) return
    if (saved.size) {
      currentSize = saved.size
      document.querySelectorAll('.size-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.size === saved.size)
      })
    }
    if (saved.title) { $('mainTitle').value = saved.title; $('previewTitle').textContent = saved.title }
    if (saved.subTitle) { $('subTitle').value = saved.subTitle; $('previewSubTitle').textContent = saved.subTitle }
    if (saved.author) { $('author').value = saved.author; $('previewAuthor').textContent = saved.author; $('previewAuthor').style.display = 'block' }
    if (saved.titleSize) { $('titleSize').value = saved.titleSize; $('titleSizeVal').textContent = saved.titleSize + 'px'; $('previewTitle').style.fontSize = saved.titleSize + 'px' }
    if (saved.color !== undefined) { currentColor = saved.color; document.querySelectorAll('.color-swatch')[saved.color]?.click() }
    if (saved.template !== undefined) { currentTemplate = saved.template; document.querySelectorAll('.template-thumb')[saved.template]?.click() }
    if (saved.textColor) {
      currentTextColor = saved.textColor
      applyTextColor()
      document.querySelectorAll('.text-color-btn').forEach((b, i) => {
        b.classList.toggle('active', TEXT_COLORS[i] && TEXT_COLORS[i].value === saved.textColor)
      })
    }
    if (saved.align) {
      currentAlign = saved.align
      content.style.alignItems = saved.align
      content.style.textAlign = saved.align === 'flex-start' ? 'left' : saved.align === 'flex-end' ? 'right' : 'center'
      document.querySelectorAll('.align-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.align === saved.align)
      })
    }
  } catch (e) { /* ignore */ }
}

// Init on load
document.addEventListener('DOMContentLoaded', init)
