<template>
  <header style="position: fixed; top: 0; left: 0; right: 0; height: 48px; padding: 0 16px; z-index: 50; display: flex; justify-content: space-between; align-items: center; background-color: #161616; border-bottom: 1px solid #393939;">
    <div style="display: flex; align-items: center; gap: 16px;">
      <span style="color: #f4f4f4; font-family: Inter, sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -0.01em;">Agent Playground</span>
    </div>
    <div style="display: flex; align-items: center; gap: 8px;">
      <!-- TTL Timer (shown when agent active) -->
      <div
        v-if="showTtl"
        style="display: flex; align-items: center; gap: 6px; padding: 4px 12px; background-color: var(--color-surface-container-high); border: 1px solid var(--color-surface-bright);"
      >
        <span class="material-symbols-outlined" style="font-size: 16px; color: var(--color-tertiary);">timer</span>
        <span class="font-code-sm text-secondary">TTL: {{ ttlDisplay }}</span>
      </div>
      <!-- Nav Icons -->
      <span
        class="material-symbols-outlined nav-icon"
        style="font-size: 20px; color: #c6c6c6; padding: 6px; cursor: pointer;"
      >timer</span>
      <span
        class="material-symbols-outlined nav-icon"
        style="font-size: 20px; color: #c6c6c6; padding: 6px; cursor: pointer;"
      >account_circle</span>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { usePlaygroundStore } from '@/stores/playground'

const store = usePlaygroundStore()

const showTtl = computed(() => !!store.activeAgent)

const ttlDisplay = computed(() => {
  if (!store.activeAgent) return '00:00'
  const expiresAt = store.activeAgent.expires_at
  if (!expiresAt) return '10:00'
  const diff = new Date(expiresAt).getTime() - Date.now()
  if (diff <= 0) return '00:00'
  const minutes = Math.floor(diff / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})
</script>

<style scoped>
.nav-icon {
  transition: background-color 150ms ease;
}
.nav-icon:hover {
  background-color: #393939;
}
</style>