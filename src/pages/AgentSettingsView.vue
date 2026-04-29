<template>
  <div style="padding: var(--spacing-md); max-width: 64rem; margin: 0 auto; overflow-y: auto; height: 100%;">
    <!-- Page Header -->
    <div class="settings-header">
      <div>
        <h1 class="font-headline-lg text-on-surface">Agent Settings</h1>
        <p class="font-body-md text-secondary" style="margin-top: var(--spacing-xs);">
          Configure parameters for active agent: <span class="text-primary">{{ agent?.name }}</span>
        </p>
      </div>
      <div style="display: flex; align-items: center; gap: var(--spacing-sm);">
        <span class="animate-pulse" style="width: 8px; height: 8px; border-radius: 9999px; background-color: var(--color-primary-container);"></span>
        <span class="font-status-label text-on-surface-variant">Agent Idle</span>
      </div>
    </div>

    <!-- HTTP Tool Configuration Module -->
    <section class="config-module">
      <!-- Module Header -->
      <div class="config-module__header">
        <h2 class="font-headline-md text-on-surface">HTTP Tool Configuration</h2>
        <div style="display: flex; gap: var(--spacing-sm);">
          <span class="material-symbols-outlined text-secondary" style="font-size: 14px; cursor: pointer; transition: color 150ms ease;" @mouseenter="($event.target as HTMLElement).style.color = 'var(--color-primary)'" @mouseleave="($event.target as HTMLElement).style.color = 'var(--color-secondary)'">expand_more</span>
        </div>
      </div>

      <!-- Module Content -->
      <div class="config-module__content">
        <!-- Left Column -->
        <div class="config-left">
          <!-- Host Whitelist -->
          <div>
            <label class="config-label">HOST WHITELIST</label>
            <p class="font-body-md text-tertiary-fixed-dim" style="font-size: 12px; margin-bottom: var(--spacing-sm);">Allow requests only to these domains.</p>
            <textarea
              v-model="settings.hostWhitelist"
              class="config-input config-textarea"
              placeholder="api.example.com&#10;data.service.net"
            ></textarea>
          </div>

          <!-- Timeout Settings -->
          <div class="timeout-grid">
            <div>
              <label class="config-label">CONNECT TIMEOUT (MS)</label>
              <input v-model.number="settings.connectTimeout" type="number" class="config-input font-code-sm" />
            </div>
            <div>
              <label class="config-label">READ TIMEOUT (MS)</label>
              <input v-model.number="settings.readTimeout" type="number" class="config-input font-code-sm" />
            </div>
          </div>

          <!-- Rate Limiting Toggle -->
          <div class="toggle-row">
            <div>
              <span class="config-label" style="display: block;">ANONYMOUS RATE LIMITING</span>
              <span class="font-status-label text-secondary">Apply generic throttling rules.</span>
            </div>
            <label class="toggle-switch">
              <input v-model="settings.rateLimiting" type="checkbox" class="toggle-checkbox" />
              <div class="toggle-track"></div>
            </label>
          </div>
        </div>

        <!-- Right Column -->
        <div class="config-right">
          <!-- Headers Editor -->
          <div style="flex: 1; display: flex; flex-direction: column;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-xs);">
              <label class="config-label">DEFAULT HEADERS</label>
              <button class="format-btn">FORMAT JSON</button>
            </div>
            <div class="code-block">
              <div class="code-block__header">
                <span class="font-code-sm text-secondary" style="font-size: 12px;">JSON</span>
                <span class="material-symbols-outlined text-secondary" style="font-size: 14px; cursor: pointer; transition: color 150ms ease;" @mouseenter="($event.target as HTMLElement).style.color = 'var(--color-on-surface)'" @mouseleave="($event.target as HTMLElement).style.color = 'var(--color-secondary)'">content_copy</span>
              </div>
              <textarea
                v-model="settings.defaultHeaders"
                class="code-block__textarea"
                spellcheck="false"
              ></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- Module Footer -->
      <div class="config-module__footer">
        <button class="btn-cancel">CANCEL</button>
        <button class="btn-save">SAVE CHANGES</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlaygroundStore } from '@/stores/playground'

const route = useRoute()
const router = useRouter()
const store = usePlaygroundStore()

const agentId = route.params.id as string
const agent = computed(() => store.agents.find(a => a.id === agentId))

const settings = ref({
  hostWhitelist: '',
  connectTimeout: 5000,
  readTimeout: 15000,
  rateLimiting: true,
  defaultHeaders: `{\n  "Accept": "application/json",\n  "User-Agent": "AgentPlayground-DataScraper/2.0",\n  "X-Custom-Header": "auth-token-xyz"\n}`
})

onMounted(async () => {
  try {
    await store.getAgent(agentId)
  } catch (e) {
    router.push('/')
  }
})
</script>

<style scoped>
.settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-surface-bright);
}

.config-module {
  border: 1px solid var(--color-surface-bright);
  background-color: var(--color-surface-container-low);
  display: flex;
  flex-direction: column;
  margin-top: var(--spacing-md);
}

.config-module__header {
  background-color: var(--color-surface-container-high);
  padding: var(--spacing-sm) var(--spacing-md);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-surface-bright);
}

.config-module__content {
  padding: var(--spacing-md);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

@media (max-width: 768px) {
  .config-module__content {
    grid-template-columns: 1fr;
  }
}

.config-module__footer {
  background-color: var(--color-surface-container-low);
  padding: var(--spacing-md);
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  border-top: 1px solid var(--color-surface-bright);
}

.config-left {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.config-right {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  height: 100%;
}

.config-label {
  display: block;
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  line-height: 16px;
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-secondary);
  margin-bottom: var(--spacing-xs);
}

.config-input {
  width: 100%;
  background-color: var(--color-surface-container-high);
  border: 1px solid var(--color-surface-bright);
  color: var(--color-on-surface);
  outline: none;
  padding: var(--spacing-sm);
  transition: border-color 150ms ease;
}

.config-input:focus {
  border-color: var(--color-primary-container);
}

.config-textarea {
  font-family: monospace;
  font-size: 12px;
  line-height: 18px;
  height: 128px;
  resize: none;
}

.timeout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  background-color: var(--color-surface-container-low);
}

.toggle-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.toggle-checkbox {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.toggle-track {
  width: 44px;
  height: 24px;
  background-color: var(--color-surface-bright);
  border-radius: 9999px;
  position: relative;
  transition: background-color 200ms ease;
}

.toggle-track::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background-color: white;
  border: 1px solid #d1d5db;
  border-radius: 9999px;
  transition: transform 200ms ease;
}

.toggle-checkbox:checked + .toggle-track {
  background-color: var(--color-primary-container);
}

.toggle-checkbox:checked + .toggle-track::after {
  transform: translateX(20px);
}

.code-block {
  flex: 1;
  border-radius: var(--radius-default);
  border: 1px solid var(--color-surface-bright);
  background-color: #000000;
  display: flex;
  flex-direction: column;
  position: relative;
  min-height: 200px;
}

.code-block__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px var(--spacing-sm);
  border-bottom: 1px solid var(--color-surface-bright);
  background-color: var(--color-surface-container-high);
}

.code-block__textarea {
  width: 100%;
  flex: 1;
  background: transparent;
  border: none;
  padding: var(--spacing-sm);
  font-family: monospace;
  font-size: 12px;
  line-height: 18px;
  color: var(--color-primary-fixed);
  outline: none;
  resize: none;
}

.format-btn {
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  letter-spacing: 0.05em;
  font-weight: 600;
  color: var(--color-primary);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 150ms ease;
}

.format-btn:hover {
  color: var(--color-primary-fixed);
}

.btn-cancel {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-surface-bright);
  color: var(--color-on-surface);
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  letter-spacing: 0.05em;
  font-weight: 600;
  background: none;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.btn-cancel:hover {
  background-color: var(--color-surface-bright);
}

.btn-save {
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-primary-container);
  color: white;
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  letter-spacing: 0.05em;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.btn-save:hover {
  background-color: var(--color-inverse-primary);
}
</style>