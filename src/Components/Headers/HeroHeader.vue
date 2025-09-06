<script setup>
import { BContainer } from 'bootstrap-vue-next'
import IMAGES from '../../utils/Images'
import MintTreeBtn from '../Buttons/MintTreeBtn.vue'
import ActionPost from '../Posts/ActionPost.vue'
const CLASSES = {
  BgLayer: 'bg-layer',
  W100: 'w-100',
  HeroTxtPnl: 'hero-txt-pnl',
  Heroheader: 'hero-header'
}

const imageArray = [
  IMAGES.Herobanner,
  IMAGES.HeroLeafLeft,
  IMAGES.SingleLeaf
]
</script>

<template>
  <div :class="CLASSES.Heroheader">
    <div :class="CLASSES.BgLayer" :style="{ backgroundImage: imageArray.map(img => `url(${img})`).join(', ') }" />
    <BContainer>
      <div :class="CLASSES.HeroTxtPnl">
        <div :class="CLASSES.W100">
          <h1>
            <span>Plant the</span>
            <span>Future</span>
          </h1>
          <h1>
            <span>Protect the</span>
            <span>Past</span>
          </h1>
        </div>
        <div :class="CLASSES.W100">
          <p>
            iTreez is reforesting the Earth with 100 million trees by 2030—uniting Indigenous knowledge, tech, and community action for real,
            trackable impact.
          </p>
          <MintTreeBtn />
          <ActionPost />
        </div>
      </div>
    </BContainer>
  </div>
</template>
