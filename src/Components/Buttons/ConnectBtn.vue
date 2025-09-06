<template>
  <BButton :class="`${CLASSES.RegBtn} ${CLASSES.Trans}`">Connect</BButton>
</template>

<script setup>
import { BButton } from 'bootstrap-vue-next'

const CLASSES = {
  RegBtn: "reg-btn",
  Trans: "trans"
}
</script>
