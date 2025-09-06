<template>
    <div :class="`${CLASSES.Futurepost} ${CLASSES.ScrollAnime}`">
        <div :class="CLASSES.BgLayer" :style="{ backgroundImage: `url(${IMAGES.sandbanner})` }" />
        <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve">
            <h2>Your Tree Can Change the Future.</h2>
            <h5>
                Be part of a movement that restores ecosystems, empowers Indigenous
                communities, and builds a transparent, reforested Earth — one tree at a
                time.
            </h5>
            <div :class="CLASSES.Space20"></div>
            <Startplantingtbtn />
        </BCol>
    </div>
</template>

<script setup>
import { BCol } from "bootstrap-vue-next"
import IMAGES from "../../utils/Images"
import Startplantingtbtn from "../Buttons/StartPlantingBtn.vue"

const CLASSES = {
    Futurepost: "future-post",
    ScrollAnime: "scroll-anime",
    BgLayer: "bg-layer",
    Twelve: 12,
    Space20: "spacer-20",
}
</script>
