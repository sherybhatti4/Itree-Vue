<script setup>
import { BImg } from "bootstrap-vue-next"
import { RouterLink } from "vue-router"
import IMAGES from "../../utils/Images"

const CLASSES = {
  PostBox: "post-box",
  ScrollAnime: "scroll-anime",
  GeneralPost: "general-post",
  PostFour: "post-four",
  ImgPnl: "img-pnl",
  TextPnl: "text-pnl",
}

const impactpost = [
  { img: IMAGES.post5, title: "100M Trees by 2030", desc: "A global reforestation target rooted in local action", link: "#" },
  { img: IMAGES.post6, title: "Indigenous-Led Projects", desc: "Every region is managed and monitored by its own people" },
  { img: IMAGES.post7, title: "Cultural Knowledge Centers", desc: "Training hubs led by tribal leaders", link: "#" },
  { img: IMAGES.post8, title: "Long-Term Stewardship", desc: "20-year protection agreements and blockchain tracking" },
]
</script>

<template>
  <div :class="[CLASSES.PostBox, CLASSES.ScrollAnime]">
    <component v-for="(post, i) in impactpost" :is="post.link ? RouterLink : 'div'" :key="i"
      :to="post.link || undefined" :class="[CLASSES.GeneralPost, CLASSES.PostFour]">
      <div :class="CLASSES.ImgPnl">
        <BImg :src="post.img" :alt="post.title" fluid />
      </div>
      <div :class="CLASSES.TextPnl">
        <h3>{{ post.title }}</h3>
        <p>{{ post.desc }}</p>
      </div>
    </component>
  </div>
</template>
