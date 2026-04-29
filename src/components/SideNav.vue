<template>
  <nav class="fixed left-0 top-12 bottom-0 w-16 z-40 bg-surface-dim border-r border-surface-bright flex flex-col items-center py-4">
    <div class="flex flex-col gap-sm w-full mt-sm">
      <router-link
        to="/"
        class="w-full flex justify-center py-sm cursor-pointer transition-all duration-150"
        :class="isActive('/') ? 'bg-surface-bright text-primary border-l-2 border-primary' : 'text-secondary hover:bg-surface-container'"
      >
        <span class="material-symbols-outlined" :class="isActive('/') ? 'filled' : ''">home</span>
      </router-link>
      <router-link
        to="/agents/create"
        class="w-full flex justify-center py-sm cursor-pointer transition-all duration-150"
        :class="isActive('/agents') ? 'bg-surface-bright text-primary border-l-2 border-primary' : 'text-secondary hover:bg-surface-container'"
      >
        <span class="material-symbols-outlined" :class="isActive('/agents') ? 'filled' : ''">smart_toy</span>
      </router-link>
    </div>
    <div class="mt-auto w-full flex justify-center py-sm cursor-pointer transition-all duration-150 text-secondary hover:bg-surface-container">
      <span class="material-symbols-outlined">help</span>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>