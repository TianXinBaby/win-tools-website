import { afterEach, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { ElTag } from 'element-plus'
import WindowsCard from '../components/WindowsCard.vue'
import { routes } from '../router'

let wrapper

afterEach(() => wrapper?.unmount())

it('Windows 资源图标整块可点击并进入对应详情页', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push('/windows')
  await router.isReady()
  wrapper = mount(WindowsCard, {
    props: {
      item: {
        id: 7,
        name: 'Windows 11',
        version: '25H2',
        architecture: 'x64',
      },
    },
    global: { plugins: [router, ElTag] },
  })

  const iconLink = wrapper.get('a.resource-symbol-link')
  const icon = iconLink.get('.resource-symbol')
  expect(icon.element.tagName).toBe('SPAN')
  expect(icon.text()).toBe('⊞')
  expect(icon.attributes('aria-hidden')).toBe('true')
  expect(iconLink.attributes('href')).toBe('/windows/7')
  expect(iconLink.attributes('aria-label')).toBe('查看详情：Windows 11')
  const navigation = new Promise((resolve) => {
    const stop = router.afterEach(() => {
      stop()
      resolve()
    })
  })
  await iconLink.trigger('click')
  await navigation
  await flushPromises()
  expect(router.currentRoute.value.name).toBe('windows-detail')
  expect(router.currentRoute.value.params.id).toBe('7')
})

it('Windows 紧凑卡片整卡可点击并展示名称和简介', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push('/windows')
  await router.isReady()
  wrapper = mount(WindowsCard, {
    props: {
      compact: true,
      item: {
        id: 8,
        name: 'Windows 10',
        description: 'Windows 10 资源简介',
      },
    },
    global: { plugins: [router, ElTag] },
  })

  const card = wrapper.get('article.compact-tool-card.compact-windows-card')
  expect(card.findAll('a')).toHaveLength(1)
  const link = card.get('a.card-link.tool-card-link')
  expect(link.attributes('href')).toBe('/windows/8')
  expect(link.attributes('aria-label')).toBe('Windows 10')
  expect(link.get('.resource-symbol').text()).toBe('⊞')
  expect(link.get('h3').text()).toBe('Windows 10')
  expect(link.get('p').text()).toBe('Windows 10 资源简介')
  expect(card.find('.tags').exists()).toBe(false)
  expect(card.find('.card-facts').exists()).toBe(false)

  const navigation = new Promise((resolve) => {
    const stop = router.afterEach(() => {
      stop()
      resolve()
    })
  })
  await link.trigger('click')
  await navigation
  await flushPromises()
  expect(router.currentRoute.value.name).toBe('windows-detail')
  expect(router.currentRoute.value.params.id).toBe('8')
})
