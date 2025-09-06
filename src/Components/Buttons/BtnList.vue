<template>
  <ul :class="CLASSES.BtnList">
    <li><BButton :class="CLASSES.RegBtn">Buy Token Now</BButton></li>
    <li><BButton :class="`${CLASSES.RegBtn} ${CLASSES.White}`">Read Whitepaper</BButton></li>
  </ul>
</template>

<script setup>
import { BButton } from 'bootstrap-vue-next'

const CLASSES = {
  BtnList: "btn-list",
  RegBtn: "reg-btn",
  White: "white"
}
</script>
