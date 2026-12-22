<script setup lang="ts">
import Dashboard from './Dashboard.vue';
import Login from './Login.vue';
import NotFound from './NotFound.vue'
import { getToken } from './github.ts';
import { ref, computed, type Component } from 'vue'

const routes: Record<string, Component> = {
  '/': Dashboard,
  '/dashboard': Dashboard,
  '/login': Login
}

const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})

const currentView = computed(() => {
  return routes[currentPath.value.slice(1) || '/'] || NotFound
})

const token = getToken()
console.log(token)
</script>

<template>
  <component :is="currentView"></component>
</template>

<style scoped></style>
