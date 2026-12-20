<script setup>
defineProps({
  item: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})
</script>
<template>
  <article v-if="compact" class="card compact-tool-card compact-windows-card">
    <RouterLink
      class="card-link tool-card-link"
      :to="{ name: 'windows-detail', params: { id: item.id } }"
      :aria-label="item.name"
    >
      <span class="resource-symbol" aria-hidden="true">⊞</span>
      <div class="tool-card-copy">
        <h3 :title="item.name">{{ item.name }}</h3>
        <p :title="item.description">{{ item.description || '暂无简介。' }}</p>
      </div>
    </RouterLink>
  </article>
  <article v-else class="card resource-card">
    <RouterLink
      class="resource-symbol-link"
      :to="{ name: 'windows-detail', params: { id: item.id } }"
      :aria-label="`查看详情：${item.name}`"
      ><span class="resource-symbol" aria-hidden="true">⊞</span></RouterLink
    >
    <h3>{{ item.name }}</h3>
    <div class="tags">
      <ElTag effect="plain">{{ item.version }}</ElTag
      ><ElTag type="info" effect="plain">{{ item.architecture || '架构待补充' }}</ElTag>
    </div>
    <p>{{ item.description || '暂无简介。' }}</p>
    <dl class="card-facts">
      <div>
        <dt>版本名称</dt>
        <dd>{{ item.edition || '未提供' }}</dd>
      </div>
      <div>
        <dt>发布日期</dt>
        <dd>{{ item.releaseDate || '未提供' }}</dd>
      </div>
    </dl>
    <RouterLink class="card-link" :to="{ name: 'windows-detail', params: { id: item.id } }"
      >查看详情 <span aria-hidden="true">→</span
      ><span class="sr-only">：{{ item.name }}</span></RouterLink
    >
  </article>
</template>
