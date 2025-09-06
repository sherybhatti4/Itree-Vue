<template>
    <BNavbar toggleable="lg" :class="[CLASSES.BgBodyTertiary, isFixed ? 'fixy' : '']">
        <!-- Logo -->
        <BNavbarBrand href="/">
            <img :src="IMAGES.logo" :class="CLASSES.Logo" alt="Logo" />
        </BNavbarBrand>

        <!-- Buttons on tablet -->
        <div :class="[CLASSES.BtnCntnr, CLASSES.ShowOnTablet]">
            <ConnectBtn />
            <MintTreeBtn />
        </div>
        <!-- Toggle Button -->
        <BNavbarToggle target="navbarScroll" />
        <BCollapse id="navbarScroll" is-nav>
            <BNavbarNav :class="CLASSES.Margins">
                <BNavItem href="/" :class="route.path === '/' ? CLASSES.ActClass : ''">Home</BNavItem>
                <BNavItem href="/Tokenomics" :class="route.path === '/Tokenomics' ? CLASSES.ActClass : ''">Tokenomics
                </BNavItem>
                <BNavItem href="/About">About Us</BNavItem>
                <BNavItem href="/Contact" :class="route.path === '/Contact' ? CLASSES.ActClass : ''">Contact Us
                </BNavItem>
            </BNavbarNav>
        </BCollapse>

        <!-- Buttons on desktop -->
        <div :class="[CLASSES.BtnCntnr, CLASSES.HideOnTablet]">
            <ConnectBtn />
            <MintTreeBtn />
        </div>
    </BNavbar>
</template>
<script setup>
import {
    BNavbar,
    BNavbarBrand,
    BNavbarToggle,
    BCollapse,
    BNavbarNav,
    BNavItem
} from 'bootstrap-vue-next'
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// utils
import IMAGES from '../utils/Images.js'

// buttons
import ConnectBtn from './buttons/ConnectBtn.vue'
import MintTreeBtn from './buttons/MintTreeBtn.vue'

const CLASSES = {
    BgBodyTertiary: 'bg-body-tertiary',
    Logo: 'logo',
    BtnCntnr: 'btn-cntnr',
    ShowOnTablet: 'show-on-tablet',
    Margins: 'me-auto my-2 my-lg-0',
    HideOnTablet: 'hide-on-tablet',
    ActClass: 'active'
}

const isFixed = ref(false)
const route = useRoute()

const handleScroll = () => {
    isFixed.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>