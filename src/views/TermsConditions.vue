<template>
  <BContainer fluid>
    <BContainer>
      <BRow>
        <BCol
          :xl="CLASSES.Twelve"
          :lg="CLASSES.Twelve"
          :class="[CLASSES.TermsPage, CLASSES.InnerContent]"
        >
          <h2 :class="CLASSES.TextCenter">Terms & Conditions</h2>

          <h3>Overview</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged. It was popularised in the 1960s
            with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus
            PageMaker including versions of Lorem Ipsum.
          </p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged. It was popularised in the 1960s
            with the release of Letraset sheets containing Lorem Ipsum passages,
            and more recently with desktop publishing software like Aldus
            PageMaker including versions of Lorem Ipsum.
          </p>

          <h3>1. Use of Service</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged.
          </p>
          <p>You agree not to:</p>
          <ul :class="CLASSES.DotList">
            <li>
              Copy, modify, or distribute any part of the Service without
              explicit permission.
            </li>
            <li>
              Attempt to reverse-engineer, decompile, or extract source code from
              our software.
            </li>
            <li>Use the Service in any unlawful or fraudulent manner.</li>
            <li>
              Engage in any activity that disrupts, damages, or impairs the
              Service.
            </li>
          </ul>

          <h3>2. Intellectual Property</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>3. User Accounts</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <ul :class="CLASSES.DotList">
            <li>Providing false or misleading information.</li>
            <li>Engaging in harmful or offensive conduct.</li>
            <li>Breaching security protocols.</li>
          </ul>

          <h3>4. Payments & Subscriptions</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>5. Limitation of Liability</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>6. Privacy & Data Protection</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>7. Termination</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>8. Changes to Terms</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>9. Governing Law</h3>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <h3>10. Contact Us</h3>
          <p>
            For inquiries regarding these Terms, please contact us at
            <a href="mailto:support@itree.com" target="_blank">
              support@Itree.com
            </a>
          </p>
        </BCol>
      </BRow>
    </BContainer>
  </BContainer>
</template>

<script setup>
import { BContainer, BRow, BCol } from "bootstrap-vue-next"

const CLASSES = {
  InnerContent: "inner-content",
  TermsPage: "terms-page",
  TextCenter: "text-center",
  DotList: "dot-list",
  Twelve: "12",
}
</script>
