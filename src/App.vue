<!-- src/App.vue -->
<template>
  <NavBar />
  <RouterView />
  <Footer />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
</script>
