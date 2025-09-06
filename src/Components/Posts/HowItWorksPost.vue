<script setup>
const CLASSES = {
  Container: "how-it-workspost-cntnr",
  Post: "how-it-works-post",
}

const steps = [
  { num: 1, title: "Seed Collection", text: "We begin with indigenous knowledge to gather diverse, native seeds." },
  { num: 2, title: "Capacity Building", text: "Empowering local communities through education and training." },
  { num: 3, title: "Tree Planting", text: "Carefully selected sites are reforested by trained indigenous teams." },
  { num: 4, title: "Post-Planting Care", text: "Trees are monitored, protected, and tracked with blockchain." }
]
</script>

<template>
  <div :class="CLASSES.Container">
    <div v-for="step in steps" :key="step.num" :class="CLASSES.Post">
      <span>{{ step.num }}</span>
      <h4>{{ step.title }}</h4>
      <p>{{ step.text }}</p>
    </div>
  </div>
</template>
