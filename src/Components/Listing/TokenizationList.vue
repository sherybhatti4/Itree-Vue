
<template>
  <ul :class="CLASSES.TokenizationList">
    <li v-for="(item, index) in tokenizationData" :key="index">
      <div :class="CLASSES.ImgPnl">
        <img :src="item.img" :alt="item.title" />
      </div>
      <div :class="CLASSES.TxtPnl">
        <h4>{{ item.title }}</h4>
        <p>{{ item.text }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup>
import IMAGES from "../../utils/Images"

const CLASSES = {
  TokenizationList: "tokenization-list",
  ImgPnl: "img-pnl",
  TxtPnl: "txt-pnl",
}

const tokenizationData = [
  {
    img: IMAGES.iconownership,
    title: "Blockchain-Verified Ownership",
    text: "Trees you support are linked to unique digital tokens.",
  },
  {
    img: IMAGES.icononitoring,
    title: "Satellite Monitoring",
    text: "Track tree growth and health with real-time updates.",
  },
  {
    img: IMAGES.iconlandcoin,
    title: "The Land Coin",
    text: "Our utility token backing reforestation efforts.",
  },
]
</script>
