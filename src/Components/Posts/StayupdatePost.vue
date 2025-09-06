<script setup>
import { BCol } from "bootstrap-vue-next"
import IMAGES from "../../utils/Images"
import Joinewhitelistbtn from "../Buttons/JoinWhitelistBtn.vue"

const CLASSES = {
    StayUpdatePost: "stay-update-post",
    ScrollAnime: "scroll-anime",
    BgLayer: "bg-layer",
    Space10: "spacer-10",
    Eight: "8",
    Ten: "10",
    Twelve: "12",
}
</script>

<template>
    <div :class="[CLASSES.StayUpdatePost, CLASSES.ScrollAnime]">
        <!-- Background layer -->
        <div :class="CLASSES.BgLayer" :style="{ backgroundImage: `url(${IMAGES.staybanner})` }" />

        <!-- Text + Button -->
        <BCol :xl="CLASSES.Eight" :lg="CLASSES.Eight" :md="CLASSES.Ten" :sm="CLASSES.Twelve">
            <h2>Stay updated as we prepare to launch the iTreez token.</h2>
            <div :class="CLASSES.Space10" />
            <Joinewhitelistbtn />
        </BCol>
    </div>
</template>
