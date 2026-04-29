<template>
  <div id="app" class="bg-background text-on-surface min-h-screen flex flex-col">
    <TopNav />
    <div class="flex flex-1 overflow-hidden">
      <SideNav />
      <main class="flex-1 pt-12 ml-16 relative">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopNav from './components/TopNav.vue'
import SideNav from './components/SideNav.vue'
</script>