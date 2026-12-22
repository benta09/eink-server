<script setup lang="ts">
import Dashboard from './Dashboard.vue';
import Login from './Login.vue';
import NotFound from './NotFound.vue'
import { getToken } from './github.ts';
import { ref, computed, type Component } from 'vue'

const token = getToken()
console.log(token)

const routes: Record<string, Component> = {
  '/': Dashboard,
  '/dashboard': Dashboard,
  '/login': Login
}

const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})

let currentView = computed(() => {
  if (token === '') { return Login }
  return routes[currentPath.value.slice(1) || '/'] || NotFound
})


</script>

<template>
  <component :is="currentView"></component>
</template>

<style scoped></style>
