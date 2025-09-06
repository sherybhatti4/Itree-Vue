<template>
  <div :class="`${CLASSES.GreenerPost} ${CLASSES.ScrollAnime}`">
    <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve">
      <h2>Investing in a Greener Tomorrow</h2>
      <h5>
        To reach our goal of planting 100 million trees by 2030, we aim to raise CAD 300 million.
        These funds will support indigenous-led nurseries, capacity building, long-term tree protection,
        and decentralized environmental governance.
      </h5>
      <div :class="CLASSES.Space20" />
      <Supporterbtnlist />
    </BCol>
  </div>
</template>

<script setup>
import { BCol } from 'bootstrap-vue-next'
import Supporterbtnlist from '../Buttons/Supporterbtnlist.vue' // adjust path if different

const CLASSES = {
  GreenerPost: "greener-post",
  ScrollAnime: "scroll-anime",
  Twelve: 12,
  Space20: "spacer-20"
}
</script>
