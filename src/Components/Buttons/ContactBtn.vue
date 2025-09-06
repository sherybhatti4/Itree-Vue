<template>
  <RouterLink to="/Contact" :class="CLASSES.RegBtn">Contact Us</RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const CLASSES = {
  RegBtn: "reg-btn"
}
</script>
