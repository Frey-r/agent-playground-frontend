<template>
  <div class="fixed inset-0 bg-black bg-opacity-70 z-40 flex items-center justify-center p-4" @click.self="$emit('close')">
    <div class="bg-surface-container-low border border-surface-bright w-full max-w-2xl flex flex-col shadow-2xl" style="max-height: 90vh;">
      <div class="bg-surface-container-high border-b border-surface-bright px-lg py-md flex justify-between items-center">
        <h2 class="font-headline-md text-headline-md text-on-surface">Delegate Task</h2>
        <button @click="$emit('close')" class="text-secondary hover:text-on-surface transition-colors">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <div class="p-lg flex-1 overflow-y-auto space-y-xl">
        <div class="space-y-md">
          <label class="font-label-caps text-label-caps text-secondary uppercase block">Available Agents</label>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div
              v-for="agent in availableAgents"
              :key="agent.id"
              @click="selectAgent(agent.id)"
              class="border p-md cursor-pointer transition-colors"
              :class="selectedAgentId === agent.id
                ? 'border-primary-container bg-surface-container-highest'
                : 'border-surface-bright hover:border-outline bg-surface-container'"
            >
              <div class="absolute top-md right-md text-primary-container" v-if="selectedAgentId === agent.id">
                <span class="material-symbols-outlined filled">check_circle</span>
              </div>
              <div class="flex items-center gap-sm mb-sm">
                <span class="material-symbols-outlined text-secondary">data_exploration</span>
                <h3 class="font-body-md text-body-md font-semibold text-on-surface">{{ agent.name }}</h3>
              </div>
              <p class="font-body-md text-body-md text-secondary text-sm">{{ agent.description || 'No description' }}</p>
              <div class="mt-sm flex items-center gap-xs">
                <div class="w-2 h-2 rounded-full bg-surface-variant border border-secondary"></div>
                <span class="font-status-label text-status-label text-secondary">Idle</span>
              </div>
            </div>
          </div>
          <p v-if="availableAgents.length === 0" class="text-secondary font-body-md text-body-md py-4 text-center">
            No other agents available. Create more agents to enable delegation.
          </p>
        </div>

        <div class="space-y-sm">
          <label class="font-label-caps text-label-caps text-secondary uppercase block">Context to Pass</label>
          <div class="border border-surface-bright bg-surface p-[1px] focus-within:border-primary-container transition-all">
            <textarea
              v-model="context"
              class="w-full bg-transparent border-none text-on-surface font-body-md text-body-md p-md focus:ring-0 resize-none h-32 placeholder-secondary"
              placeholder="Provide specific instructions or context for the delegated agent..."
            ></textarea>
          </div>
          <div class="flex justify-between items-center px-xs">
            <span class="font-status-label text-status-label text-outline">Markdown supported</span>
            <span class="font-status-label text-status-label text-outline">{{ context.length }} / 2000 chars</span>
          </div>
        </div>
      </div>

      <div class="bg-surface-container-high border-t border-surface-bright px-lg py-md flex justify-end gap-md">
        <button
          @click="$emit('close')"
          class="px-lg py-sm border border-transparent hover:border-surface-bright text-secondary hover:text-on-surface font-body-md text-body-md transition-all"
        >
          Cancel
        </button>
        <button
          @click="confirm"
          :disabled="!selectedAgentId || !context.trim()"
          class="bg-primary-container text-on-primary-container px-lg py-sm font-body-md text-body-md hover:bg-inverse-primary transition-colors flex items-center gap-sm disabled:opacity-50"
        >
          Confirm Delegation
          <span class="material-symbols-outlined text-sm">send</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePlaygroundStore } from '@/stores/playground'

const props = defineProps<{
  currentAgentId: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'delegate', targetAgentId: string, task: string): void
}>()

const store = usePlaygroundStore()
const selectedAgentId = ref<string | null>(null)
const context = ref('')

const availableAgents = computed(() => {
  return store.agents.filter(a => a.id !== props.currentAgentId)
})

function selectAgent(id: string) {
  selectedAgentId.value = id
}

function confirm() {
  if (selectedAgentId.value && context.value.trim()) {
    emit('delegate', selectedAgentId.value, context.value)
  }
}
</script>