// 卡片尺寸配置
const SIZES = {
  wechat:       { w: 900,  h: 383,  label: '公众号封面' },
  xiaohongshu:  { w: 1080, h: 1440, label: '小红书' },
  twitter:      { w: 1200, h: 675,  label: 'Twitter' },
  bilibili:     { w: 1146, h: 717,  label: 'B站封面' },
  story:        { w: 1080, h: 1920, label: '手机海报' },
  square:       { w: 1080, h: 1080, label: '正方形' }
}

// 配色方案 (12种)
const COLOR_SCHEMES = [
  {
    name: '极光紫',
    gradient: 'linear-gradient(135deg, #6C5CE7 0%, #A29BFE 50%, #74B9FF 100%)',
    thumbnail: 'linear-gradient(135deg, #6C5CE7, #74B9FF)'
  },
  {
    name: '日落橙',
    gradient: 'linear-gradient(135deg, #F12711 0%, #F5AF19 100%)',
    thumbnail: 'linear-gradient(135deg, #F12711, #F5AF19)'
  },
  {
    name: '薄荷绿',
    gradient: 'linear-gradient(135deg, #11998E 0%, #38EF7D 100%)',
    thumbnail: 'linear-gradient(135deg, #11998E, #38EF7D)'
  },
  {
    name: '星空蓝',
    gradient: 'linear-gradient(135deg, #0F0C29 0%, #302B63 50%, #24243E 100%)',
    thumbnail: 'linear-gradient(135deg, #0F0C29, #24243E)'
  },
  {
    name: '樱花粉',
    gradient: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
    thumbnail: 'linear-gradient(135deg, #F093FB, #F5576C)'
  },
  {
    name: '深海蓝',
    gradient: 'linear-gradient(135deg, #0052D4 0%, #4364F7 50%, #6FB1FC 100%)',
    thumbnail: 'linear-gradient(135deg, #0052D4, #6FB1FC)'
  },
  {
    name: '珊瑚橘',
    gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)',
    thumbnail: 'linear-gradient(135deg, #FF6B6B, #FFE66D)'
  },
  {
    name: '暗夜黑',
    gradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    thumbnail: 'linear-gradient(135deg, #232526, #414345)'
  },
  {
    name: '薰衣草',
    gradient: 'linear-gradient(135deg, #E8D5B7 0%, #B8A9C9 50%, #7B68EE 100%)',
    thumbnail: 'linear-gradient(135deg, #E8D5B7, #7B68EE)'
  },
  {
    name: '翡翠',
    gradient: 'linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)',
    thumbnail: 'linear-gradient(135deg, #00B4DB, #0083B0)'
  },
  {
    name: '玫瑰金',
    gradient: 'linear-gradient(135deg, #B76E79 0%, #F0C27F 100%)',
    thumbnail: 'linear-gradient(135deg, #B76E79, #F0C27F)'
  },
  {
    name: '极光绿',
    gradient: 'linear-gradient(135deg, #00C9A7 0%, #845EC2 100%)',
    thumbnail: 'linear-gradient(135deg, #00C9A7, #845EC2)'
  }
]

// 文字颜色选项
const TEXT_COLORS = [
  { name: '白色', value: '#FFFFFF' },
  { name: '浅灰', value: '#E0E0E0' },
  { name: '米白', value: '#FFF8E7' },
  { name: '浅黄', value: '#FFEAA7' },
  { name: '浅蓝', value: '#DFE6E9' },
  { name: '黑色', value: '#2D3436' },
  { name: '深灰', value: '#636E72' },
  { name: '金色', value: '#FFD93D' },
  { name: '粉色', value: '#FFB8D0' },
  { name: '薄荷', value: '#A8E6CF' },
  { name: '淡紫', value: '#C3AED6' },
  { name: '橙色', value: '#F8B500' }
]

// 装饰模板 (16种)
const TEMPLATES = [
  {
    name: '简约',
    id: 'minimal',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = ''
    }
  },
  {
    name: '光斑',
    id: 'bokeh',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,0.1);top:-50px;right:-70px;filter:blur(2px)"></div>
        <div style="position:absolute;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,0.08);bottom:20px;left:-40px;filter:blur(2px)"></div>
        <div style="position:absolute;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,0.12);top:35%;right:22%;filter:blur(1px)"></div>
        <div style="position:absolute;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,0.15);top:15%;left:30%;filter:blur(1px)"></div>
      `
    }
  },
  {
    name: '线条',
    id: 'lines',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.08" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="20%" x2="100%" y2="80%" stroke="white" stroke-width="2"/>
          <line x1="0" y1="40%" x2="100%" y2="100%" stroke="white" stroke-width="1.5"/>
          <line x1="20%" y1="0" x2="80%" y2="100%" stroke="white" stroke-width="1"/>
          <line x1="60%" y1="0" x2="100%" y2="60%" stroke="white" stroke-width="1.5"/>
          <line x1="10%" y1="60%" x2="50%" y2="0" stroke="white" stroke-width="1"/>
        </svg>
      `
    }
  },
  {
    name: '几何',
    id: 'geo',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;top:-30px;right:-30px;width:200px;height:200px;border:3px solid rgba(255,255,255,0.1);border-radius:50%"></div>
        <div style="position:absolute;bottom:-20px;left:-20px;width:140px;height:140px;border:3px solid rgba(255,255,255,0.08);transform:rotate(45deg)"></div>
        <div style="position:absolute;top:40%;left:10%;width:70px;height:70px;border:2px solid rgba(255,255,255,0.1);border-radius:50%"></div>
        <div style="position:absolute;bottom:25%;right:15%;width:40px;height:40px;border:2px solid rgba(255,255,255,0.12);transform:rotate(30deg)"></div>
      `
    }
  },
  {
    name: '渐变条',
    id: 'stripe',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;bottom:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#FF6B6B,#FFE66D,#38EF7D,#74B9FF,#A29BFE,#F093FB)"></div>
        <div style="position:absolute;top:0;left:0;right:0;height:3px;background:rgba(255,255,255,0.2)"></div>
      `
    }
  },
  {
    name: '角标',
    id: 'corner',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;top:0;left:0;width:70px;height:70px;border-top:4px solid rgba(255,255,255,0.3);border-left:4px solid rgba(255,255,255,0.3)"></div>
        <div style="position:absolute;bottom:0;right:0;width:70px;height:70px;border-bottom:4px solid rgba(255,255,255,0.3);border-right:4px solid rgba(255,255,255,0.3)"></div>
        <div style="position:absolute;top:0;right:0;width:30px;height:30px;border-top:3px solid rgba(255,255,255,0.15);border-right:3px solid rgba(255,255,255,0.15)"></div>
        <div style="position:absolute;bottom:0;left:0;width:30px;height:30px;border-bottom:3px solid rgba(255,255,255,0.15);border-left:3px solid rgba(255,255,255,0.15)"></div>
      `
    }
  },
  {
    name: '波浪',
    id: 'wave',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <svg style="position:absolute;bottom:0;left:0;width:100%;height:30%;opacity:0.1" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="white" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
        </svg>
        <svg style="position:absolute;top:0;left:0;width:100%;height:20%;opacity:0.06;transform:rotate(180deg)" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <path fill="white" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
        </svg>
      `
    }
  },
  {
    name: '粒子',
    id: 'dots',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      let dots = ''
      for (let i = 0; i < 40; i++) {
        const size = Math.random() * 8 + 2
        const x = Math.random() * 100
        const y = Math.random() * 100
        const opacity = Math.random() * 0.15 + 0.05
        dots += `<div style="position:absolute;width:${size}px;height:${size}px;border-radius:50%;background:rgba(255,255,255,${opacity});left:${x}%;top:${y}%"></div>`
      }
      decoration.innerHTML = dots
    }
  },
  {
    name: '网格',
    id: 'grid',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.06" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="1"/>
          </pattern></defs>
          <rect width="100%" height="100%" fill="url(#g)"/>
        </svg>
      `
    }
  },
  {
    name: '聚光灯',
    id: 'spotlight',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:70%;height:70%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,0.15) 0%,transparent 70%)"></div>
      `
    }
  },
  {
    name: '对角线',
    id: 'diagonal',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;top:0;right:0;width:50%;height:100%;background:rgba(255,255,255,0.05);clip-path:polygon(30% 0, 100% 0, 100% 100%, 0% 100%)"></div>
        <div style="position:absolute;top:0;left:0;width:40%;height:100%;background:rgba(0,0,0,0.05);clip-path:polygon(0 0, 100% 0, 60% 100%, 0 100%)"></div>
      `
    }
  },
  {
    name: '星光',
    id: 'stars',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      let stars = ''
      for (let i = 0; i < 20; i++) {
        const size = Math.random() * 4 + 2
        const x = Math.random() * 100
        const y = Math.random() * 100
        const opacity = Math.random() * 0.4 + 0.1
        const rot = Math.random() * 360
        stars += `<div style="position:absolute;left:${x}%;top:${y}%;transform:rotate(${rot}deg)">
          <svg width="${size*4}" height="${size*4}" viewBox="0 0 24 24" fill="rgba(255,255,255,${opacity})">
            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/>
          </svg>
        </div>`
      }
      decoration.innerHTML = stars
    }
  },
  {
    name: '半圆',
    id: 'semicircle',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;bottom:-20%;left:-10%;width:50%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,0.08)"></div>
        <div style="position:absolute;top:-15%;right:-8%;width:35%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,0.06)"></div>
      `
    }
  },
  {
    name: '噪点',
    id: 'noise',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      const svgNoise = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`
      decoration.innerHTML = `<div style="position:absolute;inset:0;background:${svgNoise};background-size:128px;opacity:0.5"></div>`
    }
  },
  {
    name: '渐变叠层',
    id: 'overlay',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;inset:0;background:linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.2) 100%)"></div>
        <div style="position:absolute;top:0;left:0;right:0;height:40%;background:linear-gradient(180deg, rgba(0,0,0,0.1) 0%, transparent 100%)"></div>
      `
    }
  },
  {
    name: '边框光',
    id: 'glow',
    apply(canvas, bg, decoration, color) {
      if (!canvas._customBg) bg.style.background = color
      decoration.innerHTML = `
        <div style="position:absolute;inset:0;border:2px solid rgba(255,255,255,0.15);border-radius:8px;margin:12px"></div>
        <div style="position:absolute;inset:0;border:1px solid rgba(255,255,255,0.08);border-radius:8px;margin:20px"></div>
      `
    }
  }
]
