<template>
    <div :class="CLASSES.MarqueeCntnr">
        <p :class="CLASSES.MarqueeText">{{ marqueeText }}</p>
        <p :class="CLASSES.MarqueeText">{{ marqueeText }}</p>
    </div>
</template>

<script setup>
const CLASSES = {
    MarqueeCntnr: "marquee-cntnr",
    MarqueeText: "marquee-text"
};

const marqueeText =
    "To plant a tree is to believe in tomorrow – To plant a tree is to believe in tomorrow – ".repeat(
        6
    );
</script>

