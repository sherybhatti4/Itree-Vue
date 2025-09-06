<template>
    <ul :class="CLASSES.SocialList">
        <li v-for="(item, index) in socialItems" :key="index">
            <a :href="item.href" target="_blank" rel="noopener noreferrer">
                <img :src="item.icon" alt="Social Icon" />
            </a>
        </li>
    </ul>
</template>
<script setup>
import IMAGES from "../../utils/Images"
const CLASSES = {
    SocialList: "social-list",
}
const socialItems = [
    { icon: IMAGES.iconinstagram, href: "#" },
    { icon: IMAGES.iconfacebook, href: "#" },
    { icon: IMAGES.icontelegram, href: "#" },
    { icon: IMAGES.iconx, href: "#" },
]
</script>
