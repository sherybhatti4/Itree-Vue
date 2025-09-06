<template>
    <BContainer fluid :class="CLASSES.Footer">
        <BRow>
            <BContainer>
                <BRow>
                    <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve">
                        <!-- Logo -->
                        <img :src="IMAGES.Footerlogo" :class="CLASSES.FooterLogo" alt="Logo" />
                        <h6>Rooted in purpose. Growing with techs</h6>

                        <!-- Footer Nav -->
                        <ul :class="CLASSES.FooterList">
                            <li v-for="(item, index) in navItems" :key="index">
                                <RouterLink :to="item.path"
                                    :class="[CLASSES.NavLink, route.path === item.path ? 'active' : '']">
                                    {{ item.label }}
                                </RouterLink>
                            </li>
                        </ul>
                        <p>© 2025 iTreez. All rights reserved.</p>
                    </BCol>
                </BRow>
            </BContainer>
        </BRow>
    </BContainer>
</template>
<script setup>
    import { BContainer, BRow, BCol } from 'bootstrap-vue-next'
    import { useRoute, RouterLink } from 'vue-router'
    import IMAGES from '../utils/Images.js'
    const CLASSES = {
        Twelve: "12",
        NavLink: "nav-link",
        Footer: "footer",
        FooterLogo: "footer-logo",
        FooterList: "footer-list"
    }
    const route = useRoute()
    const navItems = [
        { path: "/", label: "Home" },
        { path: "/Tokenomics", label: "Tokenomics" },
        { path: "/About", label: "About Us" },
        { path: "/Contact", label: "Contact Us" },
        { path: "/PrivacyPolicy", label: "Privacy Policy" },
        { path: "/TermsConditions", label: "Terms & Conditions" }
    ]
</script>