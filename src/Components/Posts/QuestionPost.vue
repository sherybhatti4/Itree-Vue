<template>
    <BCol :xl="CLASSES.Eight" :lg="CLASSES.Seven" :md="CLASSES.Eight" :sm="CLASSES.Twelve">
        <h2>Have Questions or Want to Collaborate?</h2>
        <h5>
            We’re always open to partnerships, feedback, and ideas.
            Let’s grow something together.
        </h5>
        <div :class="CLASSES.Space20"></div>
        <Contactbtn />
    </BCol>

    <BCol :xl="CLASSES.Four" :lg="CLASSES.Five" :md="CLASSES.Four" :sm="CLASSES.Twelve">
        <QuestionList />
    </BCol>
</template>

<script setup>
import { BCol } from "bootstrap-vue-next"
import Contactbtn from "../Buttons/ContactBtn.vue"
import QuestionList from "../Listing/QuestionList.vue"

const CLASSES = {
    Eight: 8,
    Seven: 7,
    Four: 4,
    Five: 5,
    Twelve: 12,
    Space20: "spacer-20",
}
</script>
