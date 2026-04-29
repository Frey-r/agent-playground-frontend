<template>
  <div id="app" style="background-color: var(--color-background); color: var(--color-on-surface); min-height: 100vh; display: flex; flex-direction: column;">
    <TopNav />
    <div style="display: flex; flex: 1; overflow: hidden;">
      <SideNav />
      <main style="flex: 1; padding-top: 48px; margin-left: 64px; position: relative; overflow: hidden;">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopNav from './components/TopNav.vue'
import SideNav from './components/SideNav.vue'
</script>