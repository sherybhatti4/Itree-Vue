<template>
  <ul :class="CLASSES.QuestionList">
    <li v-for="(key, index) in posts" :key="index">
      <img :src="IMAGES[key]" alt="Post" />
    </li>
  </ul>
</template>

<script setup>
import IMAGES from "../../utils/Images"

const CLASSES = {
  QuestionList: "question-list",
}

const posts = ["post9", "post10", "post11"]
</script>
