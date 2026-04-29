<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-container">
      <!-- Modal Header -->
      <div class="modal-header">
        <h2 class="font-headline-md text-on-surface">Delegate Task</h2>
        <button @click="$emit('close')" class="close-btn">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>

      <!-- Modal Body -->
      <div class="modal-body">
        <!-- Available Agents Section -->
        <div class="section">
          <label class="font-label-caps text-secondary" style="display: block;">Available Agents</label>
          <div class="agents-grid">
            <div
              v-for="agent in availableAgents"
              :key="agent.id"
              @click="selectAgent(agent.id)"
              class="agent-card"
              :class="{
                'agent-card--selected': selectedAgentId === agent.id,
                'agent-card--default': selectedAgentId !== agent.id,
              }"
            >
              <!-- Check icon for selected -->
              <div v-if="selectedAgentId === agent.id" class="check-icon">
                <span class="material-symbols-outlined filled" style="color: var(--color-primary-container);">check_circle</span>
              </div>
              <div style="display: flex; align-items: center; gap: var(--spacing-sm); margin-bottom: var(--spacing-sm);">
                <span class="material-symbols-outlined" :style="{ color: selectedAgentId === agent.id ? 'var(--color-primary-container)' : 'var(--color-secondary)' }">data_exploration</span>
                <h3 class="font-body-md text-on-surface" style="font-weight: 600;">{{ agent.name }}</h3>
              </div>
              <p class="font-body-md text-secondary" style="font-size: 14px;">{{ agent.description || 'No description' }}</p>
              <div style="margin-top: var(--spacing-sm); display: flex; align-items: center; gap: var(--spacing-xs);">
                <div style="width: 8px; height: 8px; border-radius: 9999px; background-color: var(--color-surface-variant); border: 1px solid var(--color-secondary);"></div>
                <span class="font-status-label text-secondary">Idle</span>
              </div>
            </div>
          </div>
          <p v-if="availableAgents.length === 0" class="text-secondary font-body-md" style="text-align: center; padding: 16px 0;">
            No other agents available. Create more agents to enable delegation.
          </p>
        </div>

        <!-- Context Section -->
        <div class="section" style="gap: var(--spacing-sm);">
          <label class="font-label-caps text-secondary" style="display: block;">Context to Pass</label>
          <div class="context-input-wrapper" :class="{ 'context-input-wrapper--focused': contextFocused }">
            <textarea
              v-model="context"
              @focus="contextFocused = true"
              @blur="contextFocused = false"
              class="context-textarea"
              placeholder="Provide specific instructions or context for the delegated agent..."
            ></textarea>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0 var(--spacing-xs);">
            <span class="font-status-label text-outline">Markdown supported</span>
            <span class="font-status-label text-outline">{{ context.length }} / 2000 chars</span>
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="modal-footer">
        <button @click="$emit('close')" class="cancel-btn">
          Cancel
        </button>
        <button
          @click="confirm"
          :disabled="!selectedAgentId || !context.trim()"
          class="confirm-btn"
        >
          Confirm Delegation
          <span class="material-symbols-outlined" style="font-size: 14px;">send</span>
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
const contextFocused = ref(false)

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

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.7);
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-container {
  background-color: var(--color-surface-container-low);
  border: 1px solid var(--color-surface-bright);
  width: 100%;
  max-width: 42rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  max-height: 90vh;
}

.modal-header {
  background-color: var(--color-surface-container-high);
  border-bottom: 1px solid var(--color-surface-bright);
  padding: var(--spacing-md) var(--spacing-lg);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.close-btn {
  color: var(--color-secondary);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 150ms ease;
}

.close-btn:hover {
  color: var(--color-on-surface);
}

.modal-body {
  padding: var(--spacing-lg);
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.agents-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

@media (max-width: 640px) {
  .agents-grid {
    grid-template-columns: 1fr;
  }
}

.agent-card {
  border: 1px solid var(--color-surface-bright);
  padding: var(--spacing-md);
  cursor: pointer;
  transition: all 150ms ease;
  position: relative;
}

.agent-card--selected {
  border-color: var(--color-primary-container);
  background-color: var(--color-surface-container-highest);
}

.agent-card--default {
  background-color: var(--color-surface-container);
}

.agent-card--default:hover {
  border-color: var(--color-outline);
}

.check-icon {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
}

.context-input-wrapper {
  border: 1px solid var(--color-surface-bright);
  background-color: var(--color-surface);
  padding: 1px;
  transition: all 150ms ease;
}

.context-input-wrapper--focused {
  border-color: var(--color-primary-container);
  box-shadow: 0 0 0 1px var(--color-primary-container);
}

.context-textarea {
  width: 100%;
  background: transparent;
  border: none;
  color: var(--color-on-surface);
  font-family: var(--font-family-body-md);
  font-size: var(--font-size-body-md);
  line-height: 20px;
  padding: var(--spacing-md);
  resize: none;
  height: 128px;
  outline: none;
}

.context-textarea::placeholder {
  color: var(--color-secondary);
}

.modal-footer {
  background-color: var(--color-surface-container-high);
  border-top: 1px solid var(--color-surface-bright);
  padding: var(--spacing-md) var(--spacing-lg);
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-md);
}

.cancel-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  border: 1px solid transparent;
  color: var(--color-secondary);
  font-family: var(--font-family-body-md);
  font-size: var(--font-size-body-md);
  background: none;
  cursor: pointer;
  transition: all 150ms ease;
}

.cancel-btn:hover {
  border-color: var(--color-surface-bright);
  color: var(--color-on-surface);
}

.confirm-btn {
  background-color: var(--color-primary-container);
  color: var(--color-on-primary-container);
  padding: var(--spacing-sm) var(--spacing-lg);
  font-family: var(--font-family-body-md);
  font-size: var(--font-size-body-md);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  transition: background-color 150ms ease;
}

.confirm-btn:hover {
  background-color: var(--color-inverse-primary);
}

.confirm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>