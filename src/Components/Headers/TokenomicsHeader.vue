<template>
    <BContainer fluid>
        <BRow>
            <BContainer>
                <div :class="CLASSES.TokenomicsHeader">
                    <div :class="CLASSES.BgLayer" :style="{ backgroundImage: `url(${IMAGES.tokenomicsbanner})` }" />
                    <BRow>
                        <BCol :xl="CLASSES.Eight" :lg="CLASSES.Eight" :md="CLASSES.Eight" :class="CLASSES.TextY">
                            <h1> Introducing <br /> the <span>iTreez Token</span></h1>
                            <h5>A utility token rooted in real-world impact — enabling transparency, governance, and
                                green rewards across the iTreez ecosystem.</h5>
                            <Btnlist />
                        </BCol>
                        <BCol xl="4" xl-offset="0" lg="4" lg-offset="0" md="4" md-offset="0" sm="6" sm-offset="3" xs="8"
                            xs-offset="2" :class="CLASSES.TextY">
                            <BImg :src="IMAGES.itreezcoin" alt="bg" />
                        </BCol>
                    </BRow>
                </div>
            </BContainer>
        </BRow>
    </BContainer>
</template>
<script setup>
    import { BContainer, BRow, BCol, BImg } from 'bootstrap-vue-next'
    import IMAGES from '../../utils/Images'
    import Btnlist from '../buttons/Btnlist.vue'
    const CLASSES = {
        Eight: '8',
        TextY: 'text-y',
        BgLayer: 'bg-layer',
        TokenomicsHeader: 'tokenomics-header'
    }
</script>