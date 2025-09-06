<template>
    <!-- Header -->
    <TokenomicsHeader />

    <!-- Tokenomics Page -->
    <BContainer fluid>
        <BContainer>
            <BRow>
                <BCol :xl="12" :lg="12" :class="CLASSES.TextCenter">
                    <div :class="CLASSES.Space50" />
                    <h2>What Can You Do with the iTreez Token?</h2>
                    <div :class="CLASSES.Space30" />
                </BCol>

                <BCol :xl="12" :lg="12">
                    <GeneralPosts />
                    <div :class="CLASSES.Space50" />
                </BCol>
            </BRow>
        </BContainer>
    </BContainer>

    <BContainer :class="[CLASSES.TokenomicsPnl, CLASSES.ScrollAnime]" fluid>
        <div :class="CLASSES.BGLayer" :style="{ backgroundImage: `url(${IMAGES.Junglebg})` }" />
        <BContainer>
            <BRow>
                <BCol :xl="12" :lg="12">
                    <h2>Tokenomics</h2>
                    <div :class="CLASSES.Space50" />
                    <BImg :src="IMAGES.tokenomics" alt="tokenomics Bg" />
                    <div :class="CLASSES.Space50" />
                    <h4><i>Final tokenomics will be shared upon official launch.</i></h4>
                </BCol>
            </BRow>
        </BContainer>
    </BContainer>

    <BContainer :class="CLASSES.StayupdateSection" fluid>
        <BContainer>
            <BRow>
                <BCol :xl="12" :lg="12">
                    <StayupdatePost />
                </BCol>
            </BRow>
        </BContainer>
    </BContainer>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { BContainer, BRow, BCol, BImg } from 'bootstrap-vue-next'
import IMAGES from '../utils/Images'
import TokenomicsHeader from '../Components/Headers/TokenomicsHeader.vue'
import GeneralPosts from '../Components/Posts/GeneralPosts.vue'
import StayupdatePost from '../Components/Posts/StayupdatePost.vue'

// CSS class map
const CLASSES = {
    ScrollAnime: "scroll-anime",
    BGLayer: "bg-layer",
    TextCenter: "text-center",
    Space30: "spacer-30",
    Space50: "spacer-50",
    StayupdateSection: "stayupdate-section",
    TokenomicsPnl: "tokenomics-pnl",
    Twelve: "12"
}

// Animation logic
const animatedElements = ref([])
function isElementInViewport(elem) {
    const scroll = window.pageYOffset || document.documentElement.scrollTop
    const windowHeight = window.innerHeight
    const elemTop = elem.getBoundingClientRect().top + scroll
    return elemTop - scroll < windowHeight
}
function animateSections() {
    const elementsToAnimate = document.querySelectorAll('.scroll-anime')
    const elementsInViewport = []
    elementsToAnimate.forEach((elem) => {
        if (isElementInViewport(elem)) {
            elem.classList.add('anime')
            elementsInViewport.push(elem)
        }
    })
    animatedElements.value = elementsInViewport
}
onMounted(() => {
    animateSections()
    window.addEventListener('scroll', animateSections)
})
onBeforeUnmount(() => {
    window.removeEventListener('scroll', animateSections)
})
</script>