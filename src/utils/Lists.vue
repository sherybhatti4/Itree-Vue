<template>
  <!-- Empty root, lists are components you can use -->
</template>

<script>
import { RouterLink } from 'vue-router'
import IMAGES from './images.js'

const CLASSES = {
  ContactList: 'contact-list',
  SocialList: 'social-list',
  QuestionList: 'question-list',
  TokenizationList: 'tokenization-list',
  ImgPnl: 'img-pnl',
  TxtPnl: 'txt-pnl'
}

// ===== Contact List =====
const ContactList = {
  name: 'ContactList',
  components: { RouterLink },
  data() {
    return {
      CLASSES,
      contactItems: [
        { icon: IMAGES.iconenvelope, text: 'Example@email.com', href: 'mailto:Example@email.com' },
        { icon: IMAGES.iconphone, text: '+000 0000 00000', href: 'tel:+00000000000' },
        { icon: IMAGES.iconmap, text: 'Building # 54, Location, Washington, USA' },
        { icon: IMAGES.iconclock, text: 'Mon–Fri, 9am–5pm' }
      ]
    }
  },
  template: `
    <ul :class="CLASSES.ContactList">
      <li v-for="(item, index) in contactItems" :key="index">
        <RouterLink v-if="item.href" :to="item.href">
          <img :src="item.icon" alt="Icon" /> {{ item.text }}
        </RouterLink>
        <template v-else>
          <img :src="item.icon" alt="Icon" /> {{ item.text }}
        </template>
      </li>
    </ul>
  `
}

// ===== Social List =====
const SocialList = {
  name: 'SocialList',
  data() {
    return {
      CLASSES,
      socialItems: [
        { icon: IMAGES.iconinstagram, href: '#' },
        { icon: IMAGES.iconfacebook, href: '#' },
        { icon: IMAGES.icontelegram, href: '#' },
        { icon: IMAGES.iconx, href: '#' }
      ]
    }
  },
  template: `
    <ul :class="CLASSES.SocialList">
      <li v-for="(item, index) in socialItems" :key="index">
        <a :href="item.href" target="_blank" rel="noopener noreferrer">
          <img :src="item.icon" alt="Icon" />
        </a>
      </li>
    </ul>
  `
}

// ===== Question List =====
const QuestionList = {
  name: 'QuestionList',
  data() {
    return {
      CLASSES,
      posts: ['post9', 'post10', 'post11'],
      IMAGES
    }
  },
  template: `
    <ul :class="CLASSES.QuestionList">
      <li v-for="(key, index) in posts" :key="index">
        <img :src="IMAGES[key]" alt="Post" />
      </li>
    </ul>
  `
}

// ===== Tokenization List =====
const TokenizationList = {
  name: 'TokenizationList',
  data() {
    return {
      CLASSES,
      tokenizationData: [
        {
          img: IMAGES.iconownership,
          title: 'Blockchain-Verified Ownership',
          text: 'Trees you support are linked to unique digital tokens.'
        },
        {
          img: IMAGES.icononitoring,
          title: 'Satellite Monitoring',
          text: 'Track tree growth and health with real-time updates.'
        },
        {
          img: IMAGES.iconlandcoin,
          title: 'The Land Coin',
          text: 'Our utility token backing reforestation efforts.'
        }
      ]
    }
  },
  template: `
    <ul :class="CLASSES.TokenizationList">
      <li v-for="(item, index) in tokenizationData" :key="index">
        <div :class="CLASSES.ImgPnl">
          <img :src="item.img" :alt="item.title" />
        </div>
        <div :class="CLASSES.TxtPnl">
          <h4>{{ item.title }}</h4>
          <p>{{ item.text }}</p>
        </div>
      </li>
    </ul>
  `
}

export default {
  name: 'Lists',
  components: {
    ContactList,
    SocialList,
    QuestionList,
    TokenizationList
  }
}
</script>
