<template>
  <div style="padding: var(--spacing-md); height: 100%; overflow-y: auto; background-color: var(--color-surface-container-lowest);" class="create-page">
    <div style="padding: 0 var(--spacing-lg);">
      <!-- Page Header -->
      <div class="page-header">
        <div>
          <h1 class="font-headline-lg text-on-surface">Create Agent</h1>
          <p class="font-body-md text-on-surface-variant" style="margin-top: var(--spacing-xs);">Configure base parameters and intelligence bindings.</p>
        </div>
        <!-- TTL Indicator -->
        <div class="ttl-badge">
          <div style="width: 8px; height: 8px; border-radius: 9999px; background-color: var(--color-primary-container);"></div>
          <span class="font-status-label text-on-surface-variant" style="text-transform: uppercase; letter-spacing: 0.05em;">Session TTL: 10m remaining</span>
        </div>
      </div>

      <!-- Form Grid -->
      <form @submit.prevent="handleSubmit" class="form-grid">
        <!-- Left Column: Basic Info -->
        <div class="form-left">
          <!-- Identity Module -->
          <div class="form-module">
            <div class="form-module__header">
              <span class="material-symbols-outlined" style="font-size: 16px;">id_card</span>
              <h2 class="font-label-caps">Identity Binding</h2>
            </div>
            <div class="field-group">
              <label class="field-label" for="agentName">Agent Name</label>
              <input
                v-model="form.name"
                id="agentName"
                type="text"
                placeholder="e.g. DataAnalyzer-01"
                class="field-input"
              />
            </div>
            <div class="field-group">
              <label class="field-label" for="agentDesc">Description</label>
              <textarea
                v-model="form.description"
                id="agentDesc"
                placeholder="Define primary purpose..."
                rows="3"
                class="field-input field-textarea"
              ></textarea>
            </div>
          </div>

          <!-- Engine Module -->
          <div class="form-module">
            <div class="form-module__header">
              <span class="material-symbols-outlined" style="font-size: 16px;">memory</span>
              <h2 class="font-label-caps">Compute Engine</h2>
            </div>
            <div class="field-group">
              <label class="field-label" for="modelSelect">Model Selection</label>
              <div class="select-wrapper">
                <select v-model="form.model" id="modelSelect" class="field-select">
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                  <option value="grok-3-mini">Grok 3 Mini</option>
                  <option value="grok-3">Grok 3</option>
                </select>
                <div class="select-arrow">
                  <span class="material-symbols-outlined" style="font-size: 16px;">expand_more</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="form-right">
          <!-- System Prompt Module -->
          <div class="form-module">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-sm);">
              <div class="form-module__header" style="border-bottom: none; padding-bottom: 0; margin-bottom: 0;">
                <span class="material-symbols-outlined" style="font-size: 16px;">terminal</span>
                <h2 class="font-label-caps">System Prompt</h2>
              </div>
              <span class="font-status-label" style="color: var(--color-surface-variant);">MARKDOWN SUPPORTED</span>
            </div>
            <div class="code-editor">
              <div class="code-editor__header">
                <div style="display: flex; gap: 4px;">
                  <div class="dot"></div>
                  <div class="dot"></div>
                  <div class="dot"></div>
                </div>
                <span class="font-code-sm" style="color: var(--color-surface-variant);">sys.prompt.txt</span>
              </div>
              <textarea
                v-model="form.systemPrompt"
                class="code-editor__textarea"
                placeholder="You are a specialized agent designed to..."
              ></textarea>
            </div>
          </div>

          <!-- HTTP Tool Module -->
          <div class="form-module">
            <div class="form-module__header">
              <span class="material-symbols-outlined" style="font-size: 16px;">api</span>
              <h2 class="font-label-caps">HTTP Tool Configuration</h2>
            </div>

            <!-- Method + URL -->
            <div class="endpoint-row">
              <div class="endpoint-method">
                <label class="field-label" for="httpMethod">Method</label>
                <div class="select-wrapper">
                  <select v-model="form.httpMethod" id="httpMethod" class="field-select">
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                  </select>
                  <div class="select-arrow">
                    <span class="material-symbols-outlined" style="font-size: 16px;">expand_more</span>
                  </div>
                </div>
              </div>
              <div style="flex: 3; display: flex; flex-direction: column; gap: var(--spacing-xs);">
                <label class="field-label" for="httpUrl">Endpoint URL</label>
                <input
                  v-model="form.httpUrl"
                  id="httpUrl"
                  type="text"
                  placeholder="https://api.example.com/v1/resource"
                  class="field-input font-code-sm"
                />
              </div>
            </div>

            <!-- Headers -->
            <div style="margin-top: var(--spacing-sm);">
              <label class="field-label" style="display: block; margin-bottom: var(--spacing-xs);">Headers</label>
              <div v-for="(header, index) in form.headers" :key="index" class="header-row">
                <input
                  v-model="header.key"
                  placeholder="Key (e.g. Authorization)"
                  type="text"
                  class="field-input font-code-sm"
                  style="flex: 1;"
                />
                <input
                  v-model="header.value"
                  placeholder="Value (e.g. Bearer token)"
                  type="text"
                  class="field-input font-code-sm"
                  style="flex: 1;"
                />
                <button @click="removeHeader(index)" type="button" class="delete-header-btn">
                  <span class="material-symbols-outlined" style="font-size: 18px;">delete</span>
                </button>
              </div>
              <button @click="addHeader" type="button" class="add-header-btn">
                <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
                Add Header
              </button>
            </div>
          </div>

          <!-- Submit -->
          <div style="display: flex; justify-content: flex-end; margin-top: var(--spacing-sm);">
            <button type="submit" :disabled="isSubmitting" class="submit-btn">
              <span class="material-symbols-outlined" style="font-size: 18px;">rocket_launch</span>
              {{ isSubmitting ? 'Deploying...' : 'Desplegar Agente' }}
            </button>
          </div>
        </div>
      </form>
    </div>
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

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid var(--color-surface-variant);
  padding-bottom: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.ttl-badge {
  background-color: var(--color-surface-container);
  border: 1px solid var(--color-surface-variant);
  padding: var(--spacing-xs) var(--spacing-sm);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--spacing-md);
}

@media (max-width: 1024px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

.form-left {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.form-right {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.form-module {
  background-color: var(--color-surface);
  border: 1px solid var(--color-surface-variant);
  padding: var(--spacing-module-padding);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.form-module__header {
  border-bottom: 1px solid var(--color-surface-variant);
  padding-bottom: var(--spacing-xs);
  margin-bottom: var(--spacing-xs);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-on-surface-variant);
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.field-label {
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  line-height: 16px;
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-on-surface-variant);
}

.field-input {
  background-color: var(--color-surface-container-low);
  color: var(--color-on-surface);
  font-family: var(--font-family-body-md);
  font-size: var(--font-size-body-md);
  line-height: 20px;
  border: 1px solid var(--color-surface-variant);
  outline: none;
  padding: var(--spacing-sm);
  width: 100%;
  transition: border-color 150ms ease;
}

.field-input:focus {
  border-color: var(--color-primary-container);
}

.field-input::placeholder {
  color: var(--color-surface-variant);
}

.field-textarea {
  resize: none;
}

.select-wrapper {
  position: relative;
  width: 100%;
}

.field-select {
  appearance: none;
  background-color: var(--color-surface-container-low);
  color: var(--color-on-surface);
  font-family: var(--font-family-body-md);
  font-size: var(--font-size-body-md);
  border: 1px solid var(--color-surface-variant);
  outline: none;
  padding: var(--spacing-sm);
  padding-right: var(--spacing-lg);
  width: 100%;
  cursor: pointer;
  transition: border-color 150ms ease;
}

.field-select:focus {
  border-color: var(--color-primary-container);
}

.select-arrow {
  pointer-events: none;
  position: absolute;
  inset: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 8px;
  color: var(--color-on-surface-variant);
}

.code-editor {
  position: relative;
  width: 100%;
  height: 240px;
  border: 1px solid var(--color-surface-variant);
  display: flex;
  flex-direction: column;
  background-color: #000000;
}

.code-editor__header {
  height: 24px;
  border-bottom: 1px solid var(--color-surface-variant);
  background-color: var(--color-surface-container-lowest);
  display: flex;
  align-items: center;
  padding: 0 var(--spacing-sm);
  gap: var(--spacing-sm);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: var(--color-surface-variant);
}

.code-editor__textarea {
  flex: 1;
  background: transparent;
  color: var(--color-primary);
  font-family: monospace;
  font-size: 12px;
  line-height: 18px;
  padding: var(--spacing-sm);
  border: none;
  outline: none;
  resize: none;
  width: 100%;
}

.code-editor__textarea::placeholder {
  color: var(--color-surface-variant);
}

.endpoint-row {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: var(--spacing-sm);
  align-items: flex-end;
}

.endpoint-method {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.header-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.delete-header-btn {
  color: var(--color-surface-variant);
  background-color: var(--color-surface-container-low);
  border: 1px solid var(--color-surface-variant);
  height: 38px;
  width: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 150ms ease;
  flex-shrink: 0;
}

.delete-header-btn:hover {
  color: var(--color-error);
}

.add-header-btn {
  color: var(--color-primary);
  background: none;
  border: none;
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  cursor: pointer;
  margin-top: var(--spacing-xs);
  transition: color 150ms ease;
}

.add-header-btn:hover {
  color: var(--color-primary-container);
}

.submit-btn {
  background-color: var(--color-primary-container);
  color: var(--color-on-primary-container);
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  padding: var(--spacing-sm) var(--spacing-xl);
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  cursor: pointer;
  outline: none;
  transition: all 150ms ease;
}

.submit-btn:hover {
  background-color: var(--color-primary-fixed);
  color: var(--color-on-primary-fixed);
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>