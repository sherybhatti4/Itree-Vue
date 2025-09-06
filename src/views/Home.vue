<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import { BCol, BContainer, BRow } from "bootstrap-vue-next"

import IMAGES from "../utils/Images"
import HeroHeader from "../Components/Headers/HeroHeader.vue"
import Marquee from "../Components/Marquee.vue"
import TokenizationList from "../Components/Listing/TokenizationList.vue"

import FuturePost from "../Components/Posts/FuturePost.vue"
import GreenerPost from "../Components/Posts/GreenerPost.vue"
import HowitWorksPost from "../Components/Posts/HowitWorksPost.vue"
import ImpactPosts from "../Components/Posts/ImpactPosts.vue"
import ProgramingPostList from "../Components/Posts/ProgramingPostList.vue"
import QuestionPost from "../Components/Posts/QuestionPost.vue"
import WhowearePost from "../Components/Posts/WhowearePost.vue"

const imageArray = [IMAGES.HowitWorksbanner, IMAGES.LeafLeft, IMAGES.LeafRight]

const CLASSES = {
  Eight: "8",
  Twelve: "12",
  Space20: "spacer-20",
  Space30: "spacer-30",
  Space50: "spacer-50",
  Section: "section",
  ScrollAnime: "scroll-anime",
  BGLayer: "bg-layer",
  TextCenter: "text-center",
  HowItWorks: "how-it-works",
  TokenizationSection: "tokenization-section",
  InvestingTomorrow: "investing-tomorrow",
  QuestionPost: "question-post",
}

const animatedElements = ref([])

function isElementInViewport(elem) {
  const scroll = window.pageYOffset || document.documentElement.scrollTop
  const windowHeight = window.innerHeight
  const elemTop = elem.getBoundingClientRect().top + scroll
  return elemTop - scroll < windowHeight
}

function animateSections() {
  const elementsToAnimate = document.querySelectorAll(".scroll-anime")
  const elementsInViewport = []
  elementsToAnimate.forEach((elem) => {
    if (isElementInViewport(elem)) {
      elem.classList.add("anime")
      elementsInViewport.push(elem)
    }
  })
  animatedElements.value = elementsInViewport
}

onMounted(() => {
  animateSections()
  window.addEventListener("scroll", animateSections)
})

onUnmounted(() => {
  window.removeEventListener("scroll", animateSections)
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <HeroHeader />
    <!-- Hero Section -->

    <!-- How It Works -->
    <BContainer fluid :class="[CLASSES.HowItWorks, CLASSES.ScrollAnime]">
      <div :class="CLASSES.BGLayer" :style="{ backgroundImage: imageArray.map(img => `url(${img})`).join(', ') }" />
      <BContainer>
        <BCol :xl="CLASSES.Twelve">
          <h3>Our Roots</h3>
          <h2>How It Works</h2>
          <HowitWorksPost />
          <Marquee />
        </BCol>
      </BContainer>
    </BContainer>
    <!-- How It Works -->

    <!-- Who We Are -->
    <BContainer fluid :class="[CLASSES.Section, CLASSES.ScrollAnime]">
      <BContainer>
        <WhowearePost />
      </BContainer>
    </BContainer>
    <!-- Who We Are -->

    <!-- Transparency Through Tokenization -->
    <BContainer fluid :class="[CLASSES.TokenizationSection, CLASSES.ScrollAnime]">
      <div :class="CLASSES.BGLayer" :style="{ backgroundImage: `url(${IMAGES.treebanner})` }" />
      <BContainer>
        <BRow>
          <BCol :xl="CLASSES.Eight" :lg="CLASSES.Eight" :md="CLASSES.Eight" :sm="CLASSES.Twelve">
            <h2>Transparency Through Tokenization</h2>
            <h5>
              At iTreez, every planted tree is tokenized through blockchain technology. This allows supporters around
              the world to track their trees, verify real-world impact, and become part of a transparent reforestation
              economy—powered by nature and innovation.
            </h5>
            <TokenizationList />
          </BCol>
        </BRow>
      </BContainer>
    </BContainer>
    <!-- Transparency Through Tokenization -->

    <!-- Investing in a Greener Tomorrow -->
    <BContainer fluid :class="[CLASSES.InvestingTomorrow, CLASSES.ScrollAnime]">
      <div :class="CLASSES.BGLayer" :style="{ backgroundImage: `url(${IMAGES.greenbanner})` }" />
      <BContainer>
        <BRow>
          <BCol :xl="{ span: 10, offset: 1 }" :lg="{ span: 10, offset: 1 }" :md="{ span: 10, offset: 1 }"
            :sm="{ span: 12, offset: 0 }" :xs="{ span: 12, offset: 0 }">
            <GreenerPost />
          </BCol>

          <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve" :md="CLASSES.Twelve" :sm="CLASSES.Twelve">
            <ProgramingPostList />
          </BCol>
        </BRow>
      </BContainer>
    </BContainer>
    <!-- Investing in a Greener Tomorrow -->

    <!-- Impact Post -->
    <BContainer fluid :class="[CLASSES.Section, CLASSES.ScrollAnime]">
      <BContainer>
        <BRow>
          <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve" :md="CLASSES.Twelve" :sm="CLASSES.Twelve"
            :class="CLASSES.TextCenter">
            <h2>Real People. Real Impact</h2>
            <div :class="CLASSES.Space20" />
            <h5>
              At iTreez, our mission goes beyond planting trees. We’re restoring ecosystems with the wisdom, leadership,
              and participation of Indigenous communities. Each reforestation project is locally led, culturally
              grounded, and designed for long-term environmental and social regeneration.
            </h5>
            <div :class="CLASSES.Space30" />
            <ImpactPosts />
          </BCol>
        </BRow>
      </BContainer>
    </BContainer>
    <!-- Impact Post -->

    <!-- Future Post -->
    <BContainer fluid :class="[CLASSES.Section, CLASSES.ScrollAnime]">
      <BContainer>
        <BRow>
          <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve" :md="CLASSES.Twelve" :sm="CLASSES.Twelve"
            :class="CLASSES.TextCenter">
            <FuturePost />
          </BCol>
        </BRow>
      </BContainer>
    </BContainer>
    <!-- Future Post -->

    <!-- Question Post -->
    <BContainer fluid :class="[CLASSES.Section, CLASSES.QuestionPost, CLASSES.ScrollAnime]">
      <BContainer>
        <BRow>
          <QuestionPost />
        </BRow>
      </BContainer>
    </BContainer>
    <!-- Question Post -->
  </div>
</template>
