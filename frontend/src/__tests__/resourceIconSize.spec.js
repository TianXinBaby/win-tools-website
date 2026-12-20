import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync('src/assets/main.css', 'utf8')

function declarations(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`))
  expect(match, `缺少 ${selector} 样式`).not.toBeNull()
  return Object.fromEntries(
    match[1]
      .split(';')
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => {
        const colon = item.indexOf(':')
        return [item.slice(0, colon).trim(), item.slice(colon + 1).trim()]
      }),
  )
}

describe('全站资源图标尺寸', () => {
  it('公共图标与在线工具卡片图标采用相同外框和字号', () => {
    expect(declarations('.resource-symbol')).toMatchObject({
      width: '40px',
      height: '40px',
      'min-width': '40px',
      'min-height': '40px',
      'font-size': '1rem',
    })
    expect(declarations('.compact-tool-card .tool-symbol')).toMatchObject({
      width: '40px',
      height: '40px',
      flex: '0 0 40px',
    })
    expect(declarations('.tool-symbol')).toMatchObject({ 'font-size': '1rem' })
  })

  it('Windows 紧凑卡片沿用在线工具卡片的 40×40 图标区域', () => {
    expect(declarations('.compact-windows-card .resource-symbol')).toMatchObject({
      flex: '0 0 40px',
      width: '40px',
      height: '40px',
      'min-width': '0',
      'min-height': '0',
      margin: '0',
    })
  })
})
