<script setup>
import { BContainer, BRow, BCol, BImg } from 'bootstrap-vue-next'
import IMAGES from '../../utils/Images'

const CLASSES = {
  Twelve: '12',
  ContactHeader: 'contact-header',
  ContactHeaderInner: 'contact-header-inner',
  TxtPnl: 'txt-pnl'
}
</script>

<template>
  <BContainer fluid>
    <BRow>
      <BContainer>
        <BRow>
          <BCol :xl="CLASSES.Twelve" :lg="CLASSES.Twelve" :md="CLASSES.Twelve">
            <div :class="CLASSES.ContactHeader">
              <div :class="CLASSES.ContactHeaderInner">
                <BImg :src="IMAGES.contactbanner" alt="bg" />
                <div :class="CLASSES.TxtPnl">
                  <h1>Contact Us</h1>
                </div>
                <h4>
                  Reach out — we’re open to ideas, partnerships, and purpose.
                </h4>
              </div>
            </div>
          </BCol>
        </BRow>
      </BContainer>
    </BRow>
  </BContainer>
</template>
