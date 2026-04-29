<template>
  <div class="p-md max-w-5xl mx-auto">
    <div class="flex items-center justify-between pb-sm border-b border-surface-bright">
      <div>
        <h1 class="font-headline-lg text-on-surface">Agent Settings</h1>
        <p class="font-body-md text-secondary mt-xs">Configure parameters for active agent: <span class="text-primary">{{ agent?.name }}</span></p>
      </div>
      <div class="flex items-center gap-sm">
        <span class="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
        <span class="font-status-label text-on-surface-variant">Agent Idle</span>
      </div>
    </div>

    <section class="border border-surface-bright bg-surface-container-low flex flex-col mt-md">
      <div class="bg-surface-container-high px-md py-sm flex justify-between items-center border-b border-surface-bright">
        <h2 class="font-headline-md text-on-surface">HTTP Tool Configuration</h2>
        <div class="flex gap-sm">
          <span class="material-symbols-outlined text-secondary cursor-pointer hover:text-primary transition-colors text-sm">expand_more</span>
        </div>
      </div>
      <div class="p-md space-y-lg grid grid-cols-1 md:grid-cols-2 gap-md">
        <div class="space-y-md">
          <div>
            <label class="block font-label-caps text-secondary mb-xs">HOST WHITELIST</label>
            <p class="font-body-md text-tertiary-fixed-dim mb-sm text-xs">Allow requests only to these domains.</p>
            <textarea
              v-model="settings.hostWhitelist"
              class="w-full bg-surface-container-low text-on-surface font-code-sm text-code-sm p-sm border border-surface-bright outline-none focus:border-primary-container h-32 resize-none"
              placeholder="api.example.com&#10;data.service.net"
            ></textarea>
          </div>
          <div class="grid grid-cols-2 gap-md">
            <div>
              <label class="block font-label-caps text-secondary mb-xs">CONNECT TIMEOUT (MS)</label>
              <input
                v-model.number="settings.connectTimeout"
                type="number"
                class="w-full bg-surface-container-low text-on-surface font-code-sm text-code-sm p-sm border border-surface-bright outline-none focus:border-primary-container"
              />
            </div>
            <div>
              <label class="block font-label-caps text-secondary mb-xs">READ TIMEOUT (MS)</label>
              <input
                v-model.number="settings.readTimeout"
                type="number"
                class="w-full bg-surface-container-low text-on-surface font-code-sm text-code-sm p-sm border border-surface-bright outline-none focus:border-primary-container"
              />
            </div>
          </div>
          <div class="flex items-center justify-between p-sm border border-surface-bright rounded bg-surface-container-low">
            <div>
              <span class="block font-label-caps text-on-surface">ANONYMOUS RATE LIMITING</span>
              <span class="font-status-label text-secondary">Apply generic throttling rules.</span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="settings.rateLimiting" type="checkbox" class="sr-only peer" />
              <div class="w-11 h-6 bg-surface-bright peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
            </label>
          </div>
        </div>
        <div class="space-y-md h-full flex flex-col">
          <div class="flex-1 flex flex-col">
            <div class="flex justify-between items-center mb-xs">
              <label class="block font-label-caps text-secondary">DEFAULT HEADERS</label>
              <button class="font-label-caps text-primary hover:text-primary-fixed transition-colors">FORMAT JSON</button>
            </div>
            <div class="flex-1 rounded border border-surface-bright bg-black flex flex-col relative min-h-[200px]">
              <div class="flex justify-between items-center px-sm py-1 border-b border-surface-bright bg-surface-container-high">
                <span class="font-code-sm text-secondary text-xs">JSON</span>
                <span class="material-symbols-outlined text-secondary hover:text-on-surface cursor-pointer text-sm">content_copy</span>
              </div>
              <textarea
                v-model="settings.defaultHeaders"
                class="w-full flex-1 bg-transparent border-none p-sm font-code-sm text-code-sm text-primary-fixed focus:ring-0 resize-none"
                spellcheck="false"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
      <div class="bg-surface-container-low p-md flex justify-end gap-sm border-t border-surface-bright">
        <button class="px-md py-sm border border-surface-bright text-on-surface font-label-caps hover:bg-surface-bright transition-colors">CANCEL</button>
        <button class="px-md py-sm bg-primary-container text-white font-label-caps hover:bg-inverse-primary transition-colors">SAVE CHANGES</button>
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
  defaultHeaders: `{\n  "Accept": "application/json",\n  "User-Agent": "AgentPlayground/1.0"\n}`
})

onMounted(async () => {
  try {
    await store.getAgent(agentId)
  } catch (e) {
    router.push('/')
  }
})
</script>