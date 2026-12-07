<template>
  <article id="top" class="lesson-page">
    <NuxtLink class="back-link" to="/">← {{ t("pages.backHome") }}</NuxtLink>
    <header class="page-intro">
      <h1>{{ t("pages.basics.title") }}</h1>
      <p class="page-description">{{ t("pages.basics.description") }}</p>
    </header>

    <section class="lesson-content">
      <h2>{{ t("pages.basics.sectionTitle") }}</h2>
      <p>{{ t("pages.basics.paragraph") }}</p>
      <div class="lesson-example">
        <span class="example-label">{{ t("pages.example") }}</span>
        <pre><code>&lt;script setup&gt;
import { ref } from 'vue'
const count = ref(0)
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="count++"&gt;&#123;&#123; count &#125;&#125;&lt;/button&gt;
&lt;/template&gt;</code></pre>
      </div>
      <p>{{ t("pages.basics.note") }}</p>
    </section>
  </article>
</template>

<script setup lang="ts">
const { t } = useI18n();

useHead(() => ({
  title: t("pages.basics.title"),
  meta: [{ name: "description", content: t("pages.basics.description") }],
}));
</script>

<style lang="scss" scoped>
.lesson-page {
  .lesson-example {
    margin-top: 28px;
  }
}
</style>
