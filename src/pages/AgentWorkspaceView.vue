<template>
  <div class="flex h-full overflow-hidden">
    <section class="flex-1 flex flex-col bg-surface-container border border-surface-bright h-full overflow-hidden">
      <div class="bg-surface-container-high h-10 flex items-center justify-between px-4 border-b border-surface-bright shrink-0">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[16px] text-tertiary">chat</span>
          <h2 class="font-label-caps text-label-caps text-secondary uppercase">{{ agent?.name || 'Terminal Session' }}</h2>
        </div>
        <div class="flex items-center gap-2">
          <button class="text-tertiary hover:text-on-surface transition-colors">
            <span class="material-symbols-outlined text-[16px]">minimize</span>
          </button>
          <button class="text-tertiary hover:text-on-surface transition-colors">
            <span class="material-symbols-outlined text-[16px]">open_in_full</span>
          </button>
          <button class="text-tertiary hover:text-on-surface transition-colors">
            <span class="material-symbols-outlined text-[16px]">more_vert</span>
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-md flex flex-col gap-xl">
        <div v-for="(msg, index) in conversation" :key="index" class="flex flex-col gap-xs w-full max-w-3xl" :class="msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'">
          <div class="flex items-center gap-2 mb-1">
            <span v-if="msg.role === 'assistant'" class="material-symbols-outlined text-[16px] text-primary-container">smart_toy</span>
            <span class="font-label-caps text-label-caps text-primary-container uppercase">{{ msg.role === 'assistant' ? (agent?.name || 'Agent') : 'User' }}</span>
            <div v-if="msg.role === 'assistant'" class="flex items-center gap-1 ml-2">
              <div class="w-2 h-2 rounded-full bg-green-500"></div>
              <span class="font-status-label text-status-label text-secondary">Complete</span>
            </div>
          </div>
          <div class="bg-surface-bright border border-outline-variant p-4" :class="msg.role === 'user' ? 'rounded-lg rounded-tr-none' : 'rounded-lg rounded-tl-none'">
            {{ msg.content }}
          </div>
        </div>

        <div v-if="isLoading" class="flex flex-col items-start gap-xs w-full max-w-3xl mr-auto">
          <div class="flex items-center gap-2 mb-1">
            <span class="material-symbols-outlined text-[16px] text-purple-400">smart_toy</span>
            <span class="font-label-caps text-label-caps text-purple-400 uppercase">{{ agent?.name || 'Agent' }}</span>
            <div class="flex items-center gap-1 ml-2">
              <div class="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
              <span class="font-status-label text-status-label text-secondary">Generating...</span>
            </div>
          </div>
        </div>
      </div>

      <div class="p-md border-t border-surface-bright bg-surface-container shrink-0">
        <div class="bg-surface-container-high border border-surface-bright focus-within:border-primary-container transition-colors p-2 flex flex-col gap-2">
          <textarea
            v-model="inputMessage"
            @keydown.enter.exact.prevent="sendMessage"
            placeholder="Message agent... Use '/' for commands."
            class="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-tertiary resize-none h-20 p-2 font-body-md text-body-md"
          ></textarea>
          <div class="flex justify-between items-center px-2 pb-1">
            <div class="flex items-center gap-3">
              <button class="text-tertiary hover:text-on-surface transition-colors flex items-center" title="Attach Context">
                <span class="material-symbols-outlined text-[20px]">attach_file</span>
              </button>
              <div class="flex items-center gap-1 bg-surface-bright px-2 py-1 rounded text-secondary cursor-pointer hover:bg-surface-variant transition-colors border border-outline-variant">
                <span class="font-status-label text-status-label">Model: {{ agent?.model || 'gemini-2.5-flash' }}</span>
                <span class="material-symbols-outlined text-[14px]">arrow_drop_down</span>
              </div>
            </div>
            <button
              @click="sendMessage"
              :disabled="!inputMessage.trim() || isLoading"
              class="bg-primary-container text-white px-4 py-1.5 flex items-center gap-2 hover:bg-inverse-primary transition-colors disabled:opacity-50"
            >
              <span class="font-label-caps text-label-caps">Send</span>
              <span class="material-symbols-outlined text-[16px]">send</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <aside class="w-full md:w-80 flex flex-col gap-md p-md flex-shrink-0 bg-surface">
      <div class="flex flex-col bg-surface-container border border-surface-bright overflow-hidden">
        <div class="bg-surface-container-high h-10 flex items-center px-4 border-b border-surface-bright">
          <span class="font-label-caps text-label-caps text-secondary">Inspector</span>
        </div>
        <div class="p-md flex flex-col gap-lg">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-primary-fixed-dim rounded flex items-center justify-center border border-primary-container shrink-0">
              <span class="material-symbols-outlined text-[24px] text-on-primary-fixed">psychology</span>
            </div>
            <div class="flex flex-col gap-1">
              <h3 class="font-headline-md text-headline-md text-on-surface m-0 leading-tight">{{ agent?.name || 'Agent' }}</h3>
              <span class="font-code-sm text-code-sm text-tertiary">ID: {{ agent?.id?.slice(0, 12) || 'N/A' }}</span>
            </div>
          </div>

          <div class="flex items-center justify-between p-3 bg-surface-container-lowest border border-surface-bright rounded">
            <span class="font-label-caps text-label-caps text-secondary">Status</span>
            <div class="flex items-center gap-2">
              <div class="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
              <span class="font-status-label text-status-label text-on-surface uppercase tracking-wider">Active</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-x-4 gap-y-4">
            <div class="flex flex-col gap-1">
              <span class="font-label-caps text-label-caps text-tertiary">Role</span>
              <span class="font-body-md text-body-md text-on-surface">{{ agent?.description || 'General Purpose' }}</span>
            </div>
            <div class="flex flex-col gap-1">
              <span class="font-label-caps text-label-caps text-tertiary">Model</span>
              <span class="font-code-sm text-code-sm text-on-surface bg-surface-bright px-1 w-fit rounded">{{ agent?.model || 'gemini-2.5-flash' }}</span>
            </div>
            <div class="flex flex-col gap-1">
              <span class="font-label-caps text-label-caps text-tertiary">Memory</span>
              <span class="font-body-md text-body-md text-on-surface">In-Memory (TTL)</span>
            </div>
            <div class="flex flex-col gap-1">
              <span class="font-label-caps text-label-caps text-tertiary">Tools Auth</span>
              <span class="font-body-md text-body-md text-on-surface">Full Admin</span>
            </div>
          </div>

          <div class="border-t border-surface-bright pt-lg mt-sm">
            <button
              @click="showDelegateModal = true"
              class="w-full bg-transparent border border-outline-variant text-on-surface hover:border-primary-container hover:text-primary-fixed-dim transition-colors py-2 flex items-center justify-center gap-2 group"
            >
              <span class="material-symbols-outlined text-[18px] group-hover:text-primary-fixed-dim">call_split</span>
              <span class="font-label-caps text-label-caps uppercase">Invocar otro agente (Delegar)</span>
            </button>
          </div>
        </div>
      </div>

      <div class="flex flex-col bg-surface-container border border-surface-bright rounded overflow-hidden flex-1">
        <div class="bg-surface-container-high h-10 flex items-center px-4 border-b border-surface-bright">
          <span class="font-label-caps text-label-caps text-secondary">Active Context</span>
        </div>
        <div class="p-md flex flex-col gap-3 overflow-y-auto">
          <div class="text-secondary font-body-md text-body-md text-center py-4">
            No additional context files
          </div>
        </div>
      </div>
    </aside>

    <DelegationModal
      v-if="showDelegateModal"
      :current-agent-id="agentId"
      @close="showDelegateModal = false"
      @delegate="handleDelegate"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlaygroundStore } from '@/stores/playground'
import DelegationModal from '@/components/DelegationModal.vue'

const route = useRoute()
const router = useRouter()
const store = usePlaygroundStore()

const agentId = route.params.id as string
const inputMessage = ref('')
const showDelegateModal = ref(false)

const agent = computed(() => store.activeAgent)
const conversation = computed(() => store.activeConversation || [])
const isLoading = computed(() => store.isLoading)

onMounted(async () => {
  store.setActiveAgent(agentId)
  try {
    await store.getAgent(agentId)
  } catch (e) {
    router.push('/')
  }
})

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