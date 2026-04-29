<template>
  <div class="p-md lg:p-xl h-full overflow-y-auto">
    <div class="flex justify-between items-end border-b border-surface-variant pb-md mb-md">
      <div>
        <h1 class="font-headline-lg text-headline-lg text-on-surface">Create Agent</h1>
        <p class="font-body-md text-body-md text-on-surface-variant mt-xs">Configure base parameters and intelligence bindings.</p>
      </div>
      <div class="bg-surface-container border border-surface-variant px-sm py-xs flex items-center gap-xs">
        <div class="w-2 h-2 rounded-full bg-primary-container"></div>
        <span class="font-status-label text-status-label text-on-surface-variant uppercase tracking-wider">Session TTL: 10m remaining</span>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 lg:grid-cols-12 gap-md">
      <div class="lg:col-span-4 flex flex-col gap-md">
        <div class="bg-surface border border-surface-variant p-module-padding flex flex-col gap-md">
          <div class="border-b border-surface-variant pb-xs mb-xs flex items-center gap-xs text-on-surface-variant">
            <span class="material-symbols-outlined text-[16px]">id_card</span>
            <h2 class="font-label-caps text-label-caps uppercase">Identity Binding</h2>
          </div>
          <div class="flex flex-col gap-xs">
            <label class="font-label-caps text-label-caps text-on-surface-variant uppercase" for="agentName">Agent Name</label>
            <input
              v-model="form.name"
              id="agentName"
              type="text"
              placeholder="e.g. DataAnalyzer-01"
              class="bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-variant focus:border-primary-container outline-none px-sm py-2 w-full transition-colors placeholder:text-surface-variant"
            />
          </div>
          <div class="flex flex-col gap-xs">
            <label class="font-label-caps text-label-caps text-on-surface-variant uppercase" for="agentDesc">Description</label>
            <textarea
              v-model="form.description"
              id="agentDesc"
              placeholder="Define primary purpose..."
              rows="3"
              class="bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-variant focus:border-primary-container outline-none px-sm py-2 w-full transition-colors resize-none placeholder:text-surface-variant"
            ></textarea>
          </div>
        </div>

        <div class="bg-surface border border-surface-variant p-module-padding flex flex-col gap-md">
          <div class="border-b border-surface-variant pb-xs mb-xs flex items-center gap-xs text-on-surface-variant">
            <span class="material-symbols-outlined text-[16px]">memory</span>
            <h2 class="font-label-caps text-label-caps uppercase">Compute Engine</h2>
          </div>
          <div class="flex flex-col gap-xs">
            <label class="font-label-caps text-label-caps text-on-surface-variant uppercase" for="modelSelect">Model Selection</label>
            <div class="relative w-full">
              <select
                v-model="form.model"
                id="modelSelect"
                class="appearance-none bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-variant focus:border-primary-container outline-none pl-sm pr-lg py-2 w-full transition-colors cursor-pointer"
              >
                <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                <option value="grok-3-mini">Grok 3 Mini</option>
                <option value="grok-3">Grok 3</option>
              </select>
              <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[16px]">expand_more</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-8 flex flex-col gap-md">
        <div class="bg-surface border border-surface-variant p-module-padding flex flex-col gap-xs">
          <div class="flex justify-between items-center mb-sm">
            <div class="flex items-center gap-xs text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px]">terminal</span>
              <h2 class="font-label-caps text-label-caps uppercase">System Prompt</h2>
            </div>
            <span class="font-status-label text-status-label text-surface-variant">MARKDOWN SUPPORTED</span>
          </div>
          <div class="relative w-full h-[240px] border border-surface-variant flex flex-col bg-black">
            <div class="h-6 border-b border-surface-variant bg-surface-container-lowest flex items-center px-sm gap-sm">
              <div class="flex gap-[4px]">
                <div class="w-2 h-2 rounded-full bg-surface-variant"></div>
                <div class="w-2 h-2 rounded-full bg-surface-variant"></div>
                <div class="w-2 h-2 rounded-full bg-surface-variant"></div>
              </div>
              <span class="font-code-sm text-code-sm text-surface-variant">sys.prompt.txt</span>
            </div>
            <textarea
              v-model="form.systemPrompt"
              class="flex-1 bg-transparent text-primary font-code-sm text-code-sm p-sm border-none outline-none resize-none w-full placeholder:text-surface-variant"
              placeholder="You are a specialized agent designed to..."
            ></textarea>
          </div>
        </div>

        <div class="bg-surface border border-surface-variant p-module-padding flex flex-col gap-md">
          <div class="border-b border-surface-variant pb-xs mb-sm flex items-center gap-xs text-on-surface-variant">
            <span class="material-symbols-outlined text-[16px]">api</span>
            <h2 class="font-label-caps text-label-caps uppercase">HTTP Tool Configuration</h2>
          </div>

          <div class="grid grid-cols-4 gap-sm items-end">
            <div class="col-span-1 flex flex-col gap-xs">
              <label class="font-label-caps text-label-caps text-on-surface-variant uppercase" for="httpMethod">Method</label>
              <div class="relative w-full">
                <select
                  v-model="form.httpMethod"
                  id="httpMethod"
                  class="appearance-none bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-variant focus:border-primary-container outline-none pl-sm pr-lg py-2 w-full transition-colors cursor-pointer"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-on-surface-variant">
                  <span class="material-symbols-outlined text-[16px]">expand_more</span>
                </div>
              </div>
            </div>
            <div class="col-span-3 flex flex-col gap-xs">
              <label class="font-label-caps text-label-caps text-on-surface-variant uppercase" for="httpUrl">Endpoint URL</label>
              <input
                v-model="form.httpUrl"
                id="httpUrl"
                type="text"
                placeholder="https://api.example.com/v1/resource"
                class="bg-surface-container-low text-on-surface font-code-sm text-code-sm border border-surface-variant focus:border-primary-container outline-none px-sm py-[9px] w-full transition-colors placeholder:text-surface-variant"
              />
            </div>
          </div>

          <div class="mt-sm">
            <label class="font-label-caps text-label-caps text-on-surface-variant uppercase block mb-xs">Headers</label>
            <div v-for="(header, index) in form.headers" :key="index" class="flex items-center gap-sm mb-sm">
              <input
                v-model="header.key"
                placeholder="Key (e.g. Authorization)"
                type="text"
                class="flex-1 bg-surface-container-low text-on-surface font-code-sm text-code-sm border border-surface-variant focus:border-primary-container outline-none px-sm py-2 transition-colors placeholder:text-surface-variant"
              />
              <input
                v-model="header.value"
                placeholder="Value (e.g. Bearer token)"
                type="text"
                class="flex-1 bg-surface-container-low text-on-surface font-code-sm text-code-sm border border-surface-variant focus:border-primary-container outline-none px-sm py-2 transition-colors placeholder:text-surface-variant"
              />
              <button
                @click="removeHeader(index)"
                type="button"
                class="text-surface-variant hover:text-error transition-colors p-1 flex items-center justify-center bg-surface-container-low border border-surface-variant h-[38px] w-[38px]"
              >
                <span class="material-symbols-outlined text-[18px]">delete</span>
              </button>
            </div>
            <button
              @click="addHeader"
              type="button"
              class="text-primary hover:text-primary-container font-label-caps text-label-caps uppercase flex items-center gap-xs transition-colors mt-xs"
            >
              <span class="material-symbols-outlined text-[16px]">add</span>
              Add Header
            </button>
          </div>
        </div>

        <div class="flex justify-end mt-sm">
          <button
            type="submit"
            :disabled="isSubmitting"
            class="bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase py-sm px-xl hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors flex items-center gap-sm border border-transparent outline-none disabled:opacity-50"
          >
            <span class="material-symbols-outlined text-[18px]">rocket_launch</span>
            {{ isSubmitting ? 'Deploying...' : 'Desplegar Agente' }}
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { usePlaygroundStore } from '@/stores/playground'

const router = useRouter()
const store = usePlaygroundStore()

const form = reactive({
  name: '',
  description: '',
  systemPrompt: '',
  model: 'gemini-2.5-flash',
  httpMethod: 'GET',
  httpUrl: '',
  headers: [{ key: '', value: '' }]
})

const isSubmitting = ref(false)

function addHeader() {
  form.headers.push({ key: '', value: '' })
}

function removeHeader(index: number) {
  form.headers.splice(index, 1)
}

async function handleSubmit() {
  if (!form.name || !form.systemPrompt) return

  isSubmitting.value = true
  try {
    const tools = []
    if (form.httpUrl) {
      const headers: Record<string, string> = {}
      form.headers.forEach(h => {
        if (h.key) headers[h.key] = h.value
      })
      tools.push({
        type: 'http',
        name: 'http_request',
        description: 'Make HTTP requests to external APIs',
        config: {
          url: form.httpUrl,
          method: form.httpMethod,
          headers,
          query_params: {}
        }
      })
    }

    const agent = await store.createAgent({
      name: form.name,
      description: form.description,
      systemPrompt: form.systemPrompt,
      model: form.model,
      tools
    })

    router.push(`/agents/${agent.id}`)
  } catch (e) {
    console.error('Failed to create agent:', e)
  } finally {
    isSubmitting.value = false
  }
}
</script>