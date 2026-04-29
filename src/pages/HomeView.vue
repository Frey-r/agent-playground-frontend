<template>
  <div class="home-page corkboard-bg" style="min-height: 100%; padding: var(--spacing-md);">
    <div style="max-width: 72rem; margin: 0 auto; width: 100%; display: flex; flex-direction: column; gap: var(--spacing-md);">
      <!-- Hero Module -->
      <section style="border: 1px solid var(--color-surface-bright); background-color: var(--color-surface-container-lowest); display: flex; flex-direction: column; margin-top: var(--spacing-lg);">
        <header style="background-color: var(--color-surface-bright); padding: var(--spacing-sm) var(--spacing-md); border-bottom: 1px solid var(--color-surface-bright); display: flex; align-items: center; justify-content: space-between;">
          <span class="font-label-caps text-on-surface">System.Initialize</span>
          <div style="display: flex; gap: var(--spacing-xs);">
            <div style="width: 8px; height: 8px; border-radius: 9999px; border: 1px solid var(--color-outline);"></div>
            <div style="width: 8px; height: 8px; border-radius: 9999px; border: 1px solid var(--color-outline);"></div>
          </div>
        </header>
        <div style="padding: var(--spacing-xl); display: flex; flex-direction: column; align-items: flex-start; gap: var(--spacing-lg); position: relative; overflow: hidden;">
          <div style="display: flex; flex-direction: column; gap: var(--spacing-sm); max-width: 42rem; z-index: 10;">
            <!-- Session Badge -->
            <div style="display: inline-flex; align-items: center; gap: var(--spacing-xs); padding: var(--spacing-xs) var(--spacing-sm); background-color: var(--color-surface-variant); border: 1px solid var(--color-outline-variant); width: max-content;">
              <span style="width: 8px; height: 8px; border-radius: 9999px; background-color: #10B981;"></span>
              <span class="font-code-sm text-on-surface">SESSION_TTL: 600s</span>
            </div>
            <!-- Headline -->
            <h1 class="font-headline-lg text-on-surface" style="margin-top: var(--spacing-sm);">Crea agentes efímeros en segundos.</h1>
            <p class="font-body-md text-on-surface-variant" style="max-width: 36rem;">
              Deploy lightweight, self-destructing AI instances designed for rapid prototyping and zero-state execution. Sandbox environments are spun up in memory and destroyed entirely after 10 minutes.
            </p>
          </div>
          <!-- Action Buttons -->
          <div style="margin-top: var(--spacing-md); z-index: 10; display: flex; gap: var(--spacing-sm);">
            <router-link
              to="/agents/create"
              class="btn-primary"
            >
              Crear Primer Agente
            </router-link>
            <button class="btn-ghost">
              View Documentation
            </button>
          </div>
          <!-- Network Activity -->
          <div style="margin-top: var(--spacing-xl); padding-top: var(--spacing-lg); border-top: 1px solid var(--color-surface-bright); width: 100%; z-index: 10;">
            <div style="display: flex; flex-direction: column; gap: var(--spacing-xs);">
              <span class="font-label-caps text-on-surface-variant">Network Activity</span>
              <div style="display: flex; align-items: flex-end; gap: var(--spacing-md);">
                <div style="display: flex; flex-direction: column;">
                  <span class="font-headline-lg" style="color: var(--color-primary); line-height: 1;">{{ agentsCreated.toLocaleString() }}</span>
                  <span class="font-code-sm text-on-surface" style="text-transform: uppercase; opacity: 0.7;">Total Agents Created</span>
                </div>
                <div style="display: flex; align-items: center; gap: var(--spacing-xs); margin-bottom: 4px;">
                  <span style="position: relative; display: flex; height: 8px; width: 8px;">
                    <span class="animate-ping" style="position: absolute; display: inline-flex; height: 100%; width: 100%; border-radius: 9999px; background-color: var(--color-primary); opacity: 0.75;"></span>
                    <span style="position: relative; display: inline-flex; border-radius: 9999px; height: 8px; width: 8px; background-color: var(--color-primary);"></span>
                  </span>
                  <span class="font-code-sm" style="color: var(--color-primary); text-transform: uppercase;">Live Uplink</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Feature Cards -->
      <section class="feature-grid">
        <article v-for="card in featureCards" :key="card.title" class="feature-card">
          <header class="feature-card__header">
            <span class="material-symbols-outlined text-secondary" style="font-size: 14px;">{{ card.icon }}</span>
            <span class="font-label-caps text-on-surface">{{ card.label }}</span>
          </header>
          <div style="padding: var(--spacing-md); display: flex; flex-direction: column; gap: var(--spacing-sm);">
            <h3 class="font-headline-md text-on-surface feature-card__title">{{ card.title }}</h3>
            <p class="font-body-md text-on-surface-variant">{{ card.description }}</p>
          </div>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const agentsCreated = ref(12458)

const featureCards = [
  {
    icon: 'memory',
    label: 'Architecture',
    title: 'In-Memory Storage',
    description: 'Zero disk write guarantees. All agent states, conversational context, and execution buffers exist strictly within volatile RAM allocations.'
  },
  {
    icon: 'stream',
    label: 'Transport',
    title: 'SSE Streaming',
    description: 'Low-latency, unidirectional event streams provide real-time token generation and internal reasoning logs directly to your client.'
  },
  {
    icon: 'hub',
    label: 'Orchestration',
    title: 'Agent Delegation',
    description: "Spawn sub-agents programmatically to handle parallelized sub-tasks within the parent session's TTL window."
  }
]
</script>

<style scoped>
.btn-primary {
  display: inline-flex;
  align-items: center;
  background-color: var(--color-primary-container);
  color: var(--color-on-primary-container);
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  line-height: 16px;
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  padding: var(--spacing-md) var(--spacing-lg);
  border: 1px solid transparent;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.btn-primary:hover {
  background-color: var(--color-inverse-primary);
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  background: transparent;
  color: var(--color-primary);
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  line-height: 16px;
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  padding: var(--spacing-md) var(--spacing-lg);
  border: 1px solid var(--color-outline-variant);
  cursor: pointer;
  transition: background-color 150ms ease;
}

.btn-ghost:hover {
  background-color: var(--color-surface-container-high);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

@media (max-width: 768px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  border: 1px solid var(--color-surface-bright);
  background-color: var(--color-surface-container-low);
  display: flex;
  flex-direction: column;
  transition: border-color 150ms ease;
}

.feature-card:hover {
  border-color: var(--color-primary-container);
}

.feature-card:hover .feature-card__title {
  color: var(--color-primary);
}

.feature-card__header {
  background-color: var(--color-surface-container-high);
  padding: var(--spacing-sm) var(--spacing-md);
  border-bottom: 1px solid var(--color-surface-bright);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.feature-card__title {
  transition: color 150ms ease;
}
</style>