<template>
  <div class="p-md max-w-6xl mx-auto w-full flex flex-col gap-md">
    <section class="border border-surface-bright bg-surface-container-lowest flex flex-col mt-lg">
      <header class="bg-surface-bright px-md py-sm border-b border-surface-bright flex items-center justify-between">
        <span class="font-label-caps text-label-caps text-on-surface uppercase">System.Initialize</span>
        <div class="flex gap-xs">
          <div class="w-2 h-2 rounded-full border border-outline"></div>
          <div class="w-2 h-2 rounded-full border border-outline"></div>
        </div>
      </header>
      <div class="p-xl flex flex-col items-start gap-lg relative overflow-hidden">
        <div class="flex flex-col gap-sm max-w-2xl z-10">
          <div class="inline-flex items-center gap-xs px-sm py-xs bg-surface-variant border border-outline-variant w-max">
            <span class="w-2 h-2 rounded-full bg-green-500"></span>
            <span class="font-code-sm text-code-sm text-on-surface">SESSION_TTL: 600s</span>
          </div>
          <h1 class="font-headline-lg text-headline-lg text-on-surface mt-sm">Crea agentes efímeros en segundos.</h1>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-xl">
            Deploy lightweight, self-destructing AI instances designed for rapid prototyping and zero-state execution. Sandbox environments are spun up in memory and destroyed entirely after 10 minutes.
          </p>
        </div>
        <div class="mt-md z-10 flex gap-sm">
          <router-link to="/agents/create" class="bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase px-lg py-md hover:bg-inverse-primary transition-colors border border-transparent">
            Crear Primer Agente
          </router-link>
          <button class="bg-transparent text-primary font-label-caps text-label-caps uppercase px-lg py-md border border-outline-variant hover:bg-surface-container-high transition-colors">
            View Documentation
          </button>
        </div>
        <div class="mt-xl pt-lg border-t border-surface-bright w-full z-10">
          <div class="flex flex-col gap-xs">
            <span class="font-label-caps text-label-caps text-on-surface-variant uppercase">Network Activity</span>
            <div class="flex items-end gap-md">
              <div class="flex flex-col">
                <span class="font-headline-lg text-headline-lg text-primary leading-none">{{ agentsCreated }}</span>
                <span class="font-code-sm text-code-sm text-on-surface uppercase opacity-70">Total Agents Created</span>
              </div>
              <div class="flex items-center gap-xs mb-1">
                <span class="relative flex h-2 w-2">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span class="font-code-sm text-code-sm text-primary uppercase">Live Uplink</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="grid grid-cols-1 md:grid-cols-3 gap-md mt-sm">
      <article class="border border-surface-bright bg-surface-container-low flex flex-col hover:border-primary-container transition-colors group p-md">
        <header class="bg-surface-container-high px-md py-sm border-b border-surface-bright flex items-center gap-sm">
          <span class="material-symbols-outlined text-secondary text-sm">memory</span>
          <span class="font-label-caps text-label-caps text-on-surface uppercase">Architecture</span>
        </header>
        <div class="p-md flex flex-col gap-sm">
          <h3 class="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">In-Memory Storage</h3>
          <p class="font-body-md text-body-md text-on-surface-variant">
            Zero disk write guarantees. All agent states, conversational context, and execution buffers exist strictly within volatile RAM allocations.
          </p>
        </div>
      </article>
      <article class="border border-surface-bright bg-surface-container-low flex flex-col hover:border-primary-container transition-colors group p-md">
        <header class="bg-surface-container-high px-md py-sm border-b border-surface-bright flex items-center gap-sm">
          <span class="material-symbols-outlined text-secondary text-sm">stream</span>
          <span class="font-label-caps text-label-caps text-on-surface uppercase">Transport</span>
        </header>
        <div class="p-md flex flex-col gap-sm">
          <h3 class="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">SSE Streaming</h3>
          <p class="font-body-md text-body-md text-on-surface-variant">
            Low-latency, unidirectional event streams provide real-time token generation and internal reasoning logs directly to your client.
          </p>
        </div>
      </article>
      <article class="border border-surface-bright bg-surface-container-low flex flex-col hover:border-primary-container transition-colors group p-md">
        <header class="bg-surface-container-high px-md py-sm border-b border-surface-bright flex items-center gap-sm">
          <span class="material-symbols-outlined text-secondary text-sm">hub</span>
          <span class="font-label-caps text-label-caps text-on-surface uppercase">Orchestration</span>
        </header>
        <div class="p-md flex flex-col gap-sm">
          <h3 class="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">Agent Delegation</h3>
          <p class="font-body-md text-body-md text-on-surface-variant">
            Spawn sub-agents programmatically to handle parallelized sub-tasks within the parent session's TTL window.
          </p>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const agentsCreated = ref(12458)
</script>