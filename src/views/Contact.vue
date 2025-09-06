<template>
  <!-- Header -->
  <ConnectHeader />

  <!-- Contact Us Page -->
  <BContainer :class="CLASSES.ContactPage" fluid>
    <BContainer>
      <BRow>
        <!-- Left Column -->
        <BCol :xl="CLASSES.Seven" :lg="CLASSES.Seven" :md="CLASSES.Six" :sm="CLASSES.Twelve">
          <div :class="[CLASSES.TextY, CLASSES.ShadowBox]">
            <h2>Get in Touch With iTreez</h2>
            <Forms />
          </div>
        </BCol>

        <!-- Right Column -->
        <BCol :xl="CLASSES.Five" :lg="CLASSES.Five" :md="CLASSES.Six" :sm="CLASSES.Twelve">
          <div :class="[CLASSES.TextY, CLASSES.ShadowBox]">
            <h2>Reach Us Directly</h2>
            <ContactList />
            <SocialList />
          </div>
        </BCol>
      </BRow>
    </BContainer>
  </BContainer>
</template>

<script setup>
  import { BContainer, BRow, BCol } from "bootstrap-vue-next"

  // local components
  // import ConnectHeader from "../components/Header.vue"
  import Forms from "../components/Forms.vue"
  import ContactList from "../components/Listing/ContactList.vue"
  import SocialList from "../components/Listing/SocialList.vue"
import ConnectHeader from "../Components/Headers/ConnectHeader.vue"

  const CLASSES = {
    ContactPage: "contact-page",
    TextY: "text-y",
    ShadowBox: "shadow-box",
    Five: "5",
    Six: "6",
    Seven: "7",
    Twelve: "12",
  }
</script>
