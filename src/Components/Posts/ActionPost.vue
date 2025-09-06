<script setup>
import { BImg } from "bootstrap-vue-next"
import { RouterLink } from "vue-router"
import IMAGES from '../../utils/Images'

const CLASSES = {
  ActionPost: "action-post",
  ImgPnl: "img-pnl",
  TextPnl: "text-pnl",
  SimpleLink: "simple-link",
}
</script>

<template>
  <div :class="CLASSES.ActionPost">
    <div :class="CLASSES.ImgPnl">
      <BImg :src="IMAGES.HeroSmall" alt="tokenomics Bg" />
    </div>
    <div :class="CLASSES.TextPnl">
      <h4>Ready to Make a Difference?</h4>
      <p>
        Your support can help plant, protect, and track real trees through our
        indigenous-led reforestation initiative. Choose how you'd like to
        contribute and become part of a global movement rooted in sustainability.
      </p>
      <RouterLink :class="CLASSES.SimpleLink" to="#">Take Action</RouterLink>
    </div>
  </div>
</template>
