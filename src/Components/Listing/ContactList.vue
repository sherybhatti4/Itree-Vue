<template>
    <ul :class="CLASSES.ContactList">
        <li v-for="(item, index) in contactItems" :key="index">
            <a v-if="item.href" :href="item.href">
                <img :src="item.icon" alt="Icon" /> {{ item.text }}
            </a>
            <span v-else>
                <img :src="item.icon" alt="Icon" /> {{ item.text }}
            </span>
        </li>
    </ul>
</template>
<script setup>
import IMAGES from "../../utils/Images"
const CLASSES = {
    ContactList: "contact-list",
}
const contactItems = [
    { icon: IMAGES.iconenvelope, text: "Example@email.com", href: "mailto:Example@email.com" },
    { icon: IMAGES.iconphone, text: "+000 0000 00000", href: "tel:+00000000000" },
    { icon: IMAGES.iconmap, text: "Building # 54, Location, Washington, USA" },
    { icon: IMAGES.iconclock, text: "Mon–Fri, 9am–5pm" },
]
</script>