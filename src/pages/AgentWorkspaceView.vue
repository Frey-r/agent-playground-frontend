<template>
  <div class="workspace" style="display: flex; height: 100%; overflow: hidden;">
    <!-- Central Chat Module -->
    <section class="chat-module">
      <!-- Module Header -->
      <div class="module-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="material-symbols-outlined" style="font-size: 16px; color: var(--color-tertiary);">chat</span>
          <h2 class="font-label-caps text-secondary" style="text-transform: uppercase;">Terminal Session: {{ agent?.name || 'Agent' }}</h2>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="icon-btn"><span class="material-symbols-outlined" style="font-size: 16px;">minimize</span></button>
          <button class="icon-btn"><span class="material-symbols-outlined" style="font-size: 16px;">open_in_full</span></button>
          <button class="icon-btn"><span class="material-symbols-outlined" style="font-size: 16px;">more_vert</span></button>
        </div>
      </div>

      <!-- Chat Transcript -->
      <div class="chat-transcript" ref="chatContainer">
        <div
          v-for="(msg, index) in conversation"
          :key="index"
          class="message-group"
          :class="msg.role === 'user' ? 'message-group--user' : 'message-group--agent'"
        >
          <!-- Message Header -->
          <div class="message-header">
            <span v-if="msg.role === 'assistant'" class="material-symbols-outlined" style="font-size: 16px; color: var(--color-primary-container);">smart_toy</span>
            <span class="font-label-caps" :style="{ color: msg.role === 'assistant' ? 'var(--color-primary-container)' : 'var(--color-secondary)', textTransform: 'uppercase' }">
              {{ msg.role === 'assistant' ? (agent?.name || 'Agent') : 'User' }}
            </span>
            <div v-if="msg.role === 'assistant'" style="display: flex; align-items: center; gap: 4px; margin-left: 8px;">
              <div style="width: 8px; height: 8px; border-radius: 9999px; background-color: #22c55e;"></div>
              <span class="font-status-label text-secondary">Complete</span>
            </div>
          </div>
          <!-- Message Bubble -->
          <div
            class="message-bubble"
            :class="msg.role === 'user' ? 'message-bubble--user' : 'message-bubble--agent'"
          >
            <!-- If contains code blocks, render them specially -->
            <div v-html="renderMessageContent(msg.content)"></div>
          </div>
        </div>

        <!-- Agent Typing Indicator -->
        <div v-if="isLoading" class="message-group message-group--agent">
          <div class="message-header">
            <span class="material-symbols-outlined" style="font-size: 16px; color: #c084fc;">smart_toy</span>
            <span class="font-label-caps" style="color: #c084fc; text-transform: uppercase;">{{ agent?.name || 'Agent' }}</span>
            <div style="display: flex; align-items: center; gap: 4px; margin-left: 8px;">
              <div class="animate-pulse" style="width: 8px; height: 8px; border-radius: 9999px; background-color: #a855f7;"></div>
              <span class="font-status-label text-secondary">Generating...</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Chat Input -->
      <div class="chat-input-area">
        <div class="chat-input-container" :class="{ 'chat-input-container--focused': inputFocused }">
          <textarea
            v-model="inputMessage"
            @keydown.enter.exact.prevent="sendMessage"
            @focus="inputFocused = true"
            @blur="inputFocused = false"
            placeholder="Message Orchestrator Agent... Use '/' for commands."
            class="chat-textarea"
          ></textarea>
          <div class="chat-input-footer">
            <div style="display: flex; align-items: center; gap: 12px;">
              <button class="icon-btn" title="Attach Context">
                <span class="material-symbols-outlined" style="font-size: 20px;">attach_file</span>
              </button>
              <div class="model-badge">
                <span class="font-status-label">Model: {{ agent?.model || 'gemini-2.5-flash' }}</span>
                <span class="material-symbols-outlined" style="font-size: 14px;">arrow_drop_down</span>
              </div>
              <span class="font-code-sm text-tertiary">Tokens: 1,240 / 128k</span>
            </div>
            <button
              @click="sendMessage"
              :disabled="!inputMessage.trim() || isLoading"
              class="send-btn"
            >
              <span class="font-label-caps">Send</span>
              <span class="material-symbols-outlined" style="font-size: 16px;">send</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Right Panel: Agent Inspector -->
    <aside class="inspector-panel">
      <!-- Inspector Module -->
      <div class="inspector-module">
        <div class="module-header">
          <span class="font-label-caps text-secondary">Inspector</span>
        </div>
        <div style="padding: var(--spacing-md); display: flex; flex-direction: column; gap: var(--spacing-lg);">
          <!-- Agent Header -->
          <div style="display: flex; align-items: flex-start; gap: 16px;">
            <div class="agent-avatar">
              <span class="material-symbols-outlined" style="font-size: 24px; color: var(--color-on-primary-fixed);">psychology</span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px;">
              <h3 class="font-headline-md text-on-surface" style="margin: 0; line-height: 1.2;">{{ agent?.name || 'Agent' }}</h3>
              <span class="font-code-sm text-tertiary">ID: {{ agent?.id?.slice(0, 12) || 'N/A' }}</span>
            </div>
          </div>

          <!-- Status Bar -->
          <div class="status-bar">
            <span class="font-label-caps text-secondary">Status</span>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 10px; height: 10px; border-radius: 9999px; background-color: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,0.4);"></div>
              <span class="font-status-label text-on-surface" style="text-transform: uppercase; letter-spacing: 0.05em;">Active</span>
            </div>
          </div>

          <!-- Properties Grid -->
          <div class="props-grid">
            <div class="prop-item">
              <span class="font-label-caps text-tertiary">Role</span>
              <span class="font-body-md text-on-surface">{{ agent?.description || 'General Purpose' }}</span>
            </div>
            <div class="prop-item">
              <span class="font-label-caps text-tertiary">Model</span>
              <span class="font-code-sm text-on-surface" style="background-color: var(--color-surface-bright); padding: 2px 4px; width: fit-content; border-radius: 2px;">{{ agent?.model || 'gemini-2.5-flash' }}</span>
            </div>
            <div class="prop-item">
              <span class="font-label-caps text-tertiary">Memory</span>
              <span class="font-body-md text-on-surface">In-Memory (TTL)</span>
            </div>
            <div class="prop-item">
              <span class="font-label-caps text-tertiary">Tools Auth</span>
              <span class="font-body-md text-on-surface">Full Admin</span>
            </div>
          </div>

          <!-- Delegation Button -->
          <div style="border-top: 1px solid var(--color-surface-bright); padding-top: var(--spacing-lg); margin-top: var(--spacing-sm);">
            <button @click="showDelegateModal = true" class="delegate-btn">
              <span class="material-symbols-outlined" style="font-size: 18px;">call_split</span>
              <span class="font-label-caps">Invocar otro agente (Delegar)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Context Module -->
      <div class="context-module">
        <div class="module-header">
          <span class="font-label-caps text-secondary">Active Context</span>
        </div>
        <div style="padding: var(--spacing-md); display: flex; flex-direction: column; gap: 12px; overflow-y: auto;">
          <div v-if="contextFiles.length === 0" class="text-secondary font-body-md" style="text-align: center; padding: 16px 0;">
            No additional context files
          </div>
          <div v-for="file in contextFiles" :key="file.name" class="context-file">
            <span class="material-symbols-outlined text-secondary" style="font-size: 20px;">{{ file.icon }}</span>
            <div style="display: flex; flex-direction: column;">
              <span class="font-body-md text-on-surface" style="font-size: 14px;">{{ file.name }}</span>
              <span class="font-status-label text-tertiary">{{ file.meta }}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <!-- Delegation Modal -->
    <DelegationModal
      v-if="showDelegateModal"
      :current-agent-id="agentId"
      @close="showDelegateModal = false"
      @delegate="handleDelegate"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlaygroundStore } from '@/stores/playground'
import DelegationModal from '@/components/DelegationModal.vue'

const route = useRoute()
const router = useRouter()
const store = usePlaygroundStore()

const agentId = route.params.id as string
const inputMessage = ref('')
const inputFocused = ref(false)
const showDelegateModal = ref(false)
const chatContainer = ref<HTMLElement | null>(null)

const agent = computed(() => store.activeAgent)
const conversation = computed(() => store.activeConversation || [])
const isLoading = computed(() => store.isLoading)

const contextFiles = ref([
  { icon: 'description', name: 'checkout_architecture.md', meta: '14 kb • Pinned' },
  { icon: 'data_object', name: 'server_logs_4h.json', meta: '2.1 mb • Transient' }
])

onMounted(async () => {
  store.setActiveAgent(agentId)
  try {
    await store.getAgent(agentId)
  } catch (e) {
    router.push('/')
  }
})

// Auto-scroll chat to bottom
watch(conversation, async () => {
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}, { deep: true })

function renderMessageContent(content: string): string {
  // Basic markdown-like code block rendering
  return content
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_match, lang, code) => {
      return `<div class="code-block-wrapper">
        <div class="code-block-header">
          <span class="font-code-sm text-secondary">${lang || 'code'}</span>
          <button class="copy-btn">
            <span class="material-symbols-outlined" style="font-size: 14px;">content_copy</span>
            <span class="font-code-sm">Copy</span>
          </button>
        </div>
        <pre class="code-block-pre"><code>${escapeHtml(code)}</code></pre>
      </div>`
    })
    .replace(/\n/g, '<br>')
}

function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

async function sendMessage() {
  const msg = inputMessage.value.trim()
  if (!msg || isLoading.value) return
  inputMessage.value = ''
  await store.sendMessage(msg)
}

async function handleDelegate(_targetAgentId: string, _task: string) {
  showDelegateModal.value = false
}
</script>

<style scoped>
.workspace {
  background-color: var(--color-background);
  padding: var(--spacing-md);
  gap: var(--spacing-md);
}

.chat-module {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface-container);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  height: 100%;
  overflow: hidden;
  flex-shrink: 0;
}

.module-header {
  background-color: var(--color-surface-container-high);
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid var(--color-surface-bright);
  flex-shrink: 0;
}

.icon-btn {
  color: var(--color-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: color 150ms ease;
}

.icon-btn:hover {
  color: var(--color-on-surface);
}

.chat-transcript {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.message-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  width: 100%;
  max-width: 48rem;
}

.message-group--user {
  margin-left: auto;
  align-items: flex-end;
}

.message-group--agent {
  margin-right: auto;
  align-items: flex-start;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.message-bubble {
  padding: 16px;
  width: fit-content;
  max-width: 100%;
}

.message-bubble--user {
  background-color: var(--color-surface-bright);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-lg);
  border-top-right-radius: 0;
  color: var(--color-on-surface);
}

.message-bubble--agent {
  background-color: var(--color-surface-container-lowest);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-lg);
  border-top-left-radius: 0;
  color: var(--color-on-surface);
}

.chat-input-area {
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-surface-bright);
  background-color: var(--color-surface-container);
  flex-shrink: 0;
}

.chat-input-container {
  background-color: var(--color-surface-container-high);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 150ms ease;
}

.chat-input-container--focused {
  border-color: var(--color-primary-container);
}

.chat-textarea {
  width: 100%;
  background: transparent;
  border: none;
  color: var(--color-on-surface);
  resize: none;
  height: 80px;
  padding: 8px;
  font-family: var(--font-family-body-md);
  font-size: var(--font-size-body-md);
  line-height: 20px;
  outline: none;
}

.chat-textarea::placeholder {
  color: var(--color-tertiary);
}

.chat-input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8px 4px;
}

.model-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: var(--color-surface-bright);
  padding: 4px 8px;
  border-radius: var(--radius-default);
  color: var(--color-secondary);
  cursor: pointer;
  border: 1px solid var(--color-outline-variant);
  transition: background-color 150ms ease;
}

.model-badge:hover {
  background-color: var(--color-surface-variant);
}

.send-btn {
  background-color: var(--color-primary-container);
  color: white;
  padding: 6px 16px;
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.send-btn:hover {
  background-color: var(--color-inverse-primary);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Inspector Panel */
.inspector-panel {
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .inspector-panel {
    display: none;
  }
}

.inspector-module {
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface-container);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  overflow: hidden;
}

.agent-avatar {
  width: 48px;
  height: 48px;
  background-color: var(--color-primary-fixed-dim);
  border-radius: var(--radius-default);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-primary-container);
  flex-shrink: 0;
}

.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background-color: var(--color-surface-container-lowest);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
}

.props-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.prop-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.delegate-btn {
  width: 100%;
  background: transparent;
  border: 1px solid var(--color-outline-variant);
  color: var(--color-on-surface);
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 150ms ease;
}

.delegate-btn:hover {
  border-color: var(--color-primary-container);
  color: var(--color-primary-fixed-dim);
}

.context-module {
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface-container);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  overflow: hidden;
  flex: 1;
}

.context-file {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  background-color: var(--color-surface-container-lowest);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius-default);
  cursor: pointer;
  transition: border-color 150ms ease;
}

.context-file:hover {
  border-color: var(--color-primary-container);
}

/* Code blocks inside messages */
:deep(.code-block-wrapper) {
  background-color: #000000;
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  overflow: hidden;
  margin: 16px 0;
}

:deep(.code-block-header) {
  background-color: var(--color-surface-container-high);
  padding: 8px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-surface-bright);
}

:deep(.copy-btn) {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-tertiary);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 150ms ease;
}

:deep(.copy-btn:hover) {
  color: var(--color-on-surface);
}

:deep(.code-block-pre) {
  padding: 16px;
  margin: 0;
  font-family: monospace;
  font-size: 12px;
  line-height: 18px;
  overflow-x: auto;
  color: var(--color-secondary);
}
</style>