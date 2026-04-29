<template>
  <nav class="sidenav">
    <div class="sidenav__top">
      <!-- Home -->
      <router-link
        to="/"
        class="nav-item"
        :class="isActive('/') ? 'nav-item--active' : 'nav-item--inactive'"
      >
        <span class="material-symbols-outlined" :class="{ filled: isActive('/') }" style="font-size: 24px;">home</span>
        <span class="nav-label">Home</span>
      </router-link>

      <!-- Agents -->
      <router-link
        to="/agents/create"
        class="nav-item"
        :class="isActive('/agents') ? 'nav-item--active' : 'nav-item--inactive'"
      >
        <span class="material-symbols-outlined" :class="{ filled: isActive('/agents') }" style="font-size: 24px;">smart_toy</span>
        <span class="nav-label">Agents</span>
      </router-link>

      <!-- Settings -->
      <router-link
        :to="settingsPath"
        class="nav-item"
        :class="isSettingsActive ? 'nav-item--active' : 'nav-item--inactive'"
      >
        <span class="material-symbols-outlined" :class="{ filled: isSettingsActive }" style="font-size: 24px;">settings</span>
        <span class="nav-label">Settings</span>
      </router-link>
    </div>

    <!-- Help (Bottom) -->
    <div class="sidenav__bottom">
      <div class="nav-item nav-item--inactive" style="cursor: pointer;">
        <span class="material-symbols-outlined" style="font-size: 24px;">help</span>
        <span class="nav-label">Help</span>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePlaygroundStore } from '@/stores/playground'

const route = useRoute()
const store = usePlaygroundStore()

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path) && !route.path.includes('settings')
}

const isSettingsActive = computed(() => route.path.includes('settings'))

const settingsPath = computed(() => {
  const agentId = store.activeAgentId || 'default'
  return `/agents/${agentId}/settings`
})
</script>

<style scoped>
.sidenav {
  position: fixed;
  left: 0;
  top: 48px;
  bottom: 0;
  width: 64px;
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  background-color: #161616;
  border-right: 1px solid #393939;
}

@media (max-width: 768px) {
  .sidenav {
    display: none;
  }
}

.sidenav__top {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  margin-top: 4px;
}

.sidenav__bottom {
  margin-top: auto;
  width: 100%;
}

.nav-item {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 0;
  gap: 2px;
  cursor: pointer;
  transition: all 150ms ease;
  text-decoration: none;
}

.nav-item--active {
  background-color: #393939;
  color: #0F62FE;
  border-left: 2px solid #0F62FE;
}

.nav-item--inactive {
  color: #c6c6c6;
  border-left: 2px solid transparent;
}

.nav-item--inactive:hover {
  background-color: #262626;
}

.nav-label {
  font-family: Inter, sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: 2px;
}
</style>