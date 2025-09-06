<script setup lang="ts">
import { ref } from 'vue'
import {
  BForm,
  BFormFloatingLabel,
  BFormInput,
  BFormTextarea,
  BButton
} from 'bootstrap-vue-next'

// form state
const textFloatingLabel = ref('')

const CLASSES = {
  SubmitCntnr: 'submit-cntnr',
  SubmitBtn: 'submit-btn'
}
</script>

<template>
  <BForm>
    <!-- Email -->
    <BFormFloatingLabel label="Email address" class="my-2">
      <BFormInput id="floatingEmail" type="email" placeholder="Email address" />
    </BFormFloatingLabel>

    <!-- Password -->
    <BFormFloatingLabel label="Password" class="my-2">
      <BFormInput id="floatingPassword" type="password" placeholder="Password" />
    </BFormFloatingLabel>

    <!-- Textarea -->
    <BFormFloatingLabel label="Type something" class="my-2">
      <BFormTextarea id="textarea-floatinglabel" v-model="textFloatingLabel" placeholder="Enter something..."
        style="height: 6rem" />
    </BFormFloatingLabel>

    <!-- Submit Button -->
    <div :class="CLASSES.SubmitCntnr">
      <BButton type="submit" :class="CLASSES.SubmitBtn">
        Send Message
      </BButton>
    </div>
  </BForm>
</template>
