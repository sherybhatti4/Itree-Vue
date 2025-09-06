<script setup>
import { BImg } from "bootstrap-vue-next"
import IMAGES from "../../utils/Images"

const CLASSES = {
  PostBox: "post-box",
  ScrollAnime: "scroll-anime",
  ProgramPost: "program-post",
  PostFour: "post-four",
  ImgPnl: "img-pnl",
  TextPnl: "text-pnl",
}

const programs = [
  { img: IMAGES.iconnursery, title: "Nursery Expansion", text: "Scaling local seed nurseries in indigenous regions." },
  { img: IMAGES.icontraining, title: "Training Programs", text: "Educating and empowering local communities." },
  { img: IMAGES.iconplanting, title: "Tree Planting", text: "High-impact planting zones selected for biodiversity." },
  { img: IMAGES.iconmonitizing, title: "Monitoring & Tokenization", text: "Using blockchain and satellite tech to ensure transparency." },
]
</script>

<template>
  <div :class="[CLASSES.PostBox, CLASSES.ScrollAnime]">
    <div v-for="(program, i) in programs" :key="i" :class="[CLASSES.ProgramPost, CLASSES.PostFour]">
      <div :class="CLASSES.ImgPnl">
        <BImg :src="program.img" alt="icon" fluid />
      </div>
      <div :class="CLASSES.TextPnl">
        <h3>{{ program.title }}</h3>
        <p>{{ program.text }}</p>
      </div>
    </div>
  </div>
</template>