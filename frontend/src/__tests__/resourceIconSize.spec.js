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
  it('公共图标与在线工具卡片图标一样采用 40×40 外框', () => {
    expect(declarations('.resource-symbol')).toMatchObject({
      width: '40px',
      height: '40px',
      'min-width': '40px',
      'min-height': '40px',
    })
    expect(declarations('.compact-tool-card .tool-symbol')).toMatchObject({
      width: '40px',
      height: '40px',
      flex: '0 0 40px',
    })
  })
})
