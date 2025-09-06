<template>
  <ul :class="`${CLASSES.BtnList} ${CLASSES.Center}`">
    <li><BButton :class="CLASSES.RegBtn">Become a Supporter</BButton></li>
    <li>
      <BButton :class="`${CLASSES.RegBtn} ${CLASSES.Border} ${CLASSES.Trans}`">
        Learn More
      </BButton>
    </li>
  </ul>
</template>

<script setup>
import { BButton } from 'bootstrap-vue-next'

const CLASSES = {
  BtnList: "btn-list",
  RegBtn: "reg-btn",
  Border: "borderd",
  Trans: "trans",
  Center: "center"
}
</script>
