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
    TextPnl: "text-pnl"
}

const posts = [
    {
        img: IMAGES.post1,
        title: "Plant Trees",
        desc: "Use tokens to fund reforestation campaigns.",
        link: "#"
    },
    {
        img: IMAGES.post2,
        title: "Governance",
        desc: "Vote on project decisions and planting regions."
    },
    {
        img: IMAGES.post3,
        title: "Rewards",
        desc: "Earn tokens for contributions or staking.",
        link: "#"
    },
    {
        img: IMAGES.post4,
        title: "Track Impact",
        desc: "Each token is tied to real-world environmental data."
    }
]
</script>

<template>
    <div :class="[CLASSES.PostBox, CLASSES.ScrollAnime]">
        <template v-for="(post, index) in posts" :key="index">
            <component :is="post.link ? RouterLink : 'div'" :to="post.link"
                :class="[CLASSES.GeneralPost, CLASSES.PostFour]">
                <div :class="CLASSES.ImgPnl">
                    <BImg :src="post.img" :alt="post.title" />
                </div>
                <div :class="CLASSES.TextPnl">
                    <h3>{{ post.title }}</h3>
                    <p>{{ post.desc }}</p>
                </div>
            </component>
        </template>
    </div>
</template>
