<script setup>
import { BRow, BCol, BImg } from "bootstrap-vue-next"
import { RouterLink } from "vue-router"
import IMAGES from "../../utils/Images"

const CLASSES = {
  ShadowBox: "shadow-box",
  ScrollAnime: "scroll-anime",
  WhoWeArePost: "who-we-are-post",
  SimpleLink: "simple-link",
  ArrowRight: "fa fa-arrow-right",
  Space30: "spacer-30",
}
</script>

<template>
  <div :class="[CLASSES.ShadowBox, CLASSES.ScrollAnime, CLASSES.WhoWeArePost]">
    <BRow>
      <BCol cols="12" lg="6">
        <h3>Who We Are</h3>
        <h2>Rooted in Purpose. Driven by Impact.</h2>
        <p>
          iTreez is an indigenous-led reforestation project combining traditional
          knowledge with modern technology to heal ecosystems, empower communities,
          and create transparent, token-backed environmental impact. Our goal:
          100 million trees by 2030.
        </p>
        <RouterLink :class="CLASSES.SimpleLink" to="#">
          Learn More <i :class="CLASSES.ArrowRight" />
        </RouterLink>
        <div :class="CLASSES.Space30" />
      </BCol>
      <BCol cols="12" lg="6">
        <BImg :src="IMAGES.whoweare" alt="Who We Are" fluid />
      </BCol>
    </BRow>
  </div>
</template>
