<template>
  <article id="top" class="lesson-page">
    <NuxtLink class="back-link" to="/">← {{ t("pages.backHome") }}</NuxtLink>
    <header class="page-intro">
      <h1>{{ t("pages.components.title") }}</h1>
      <p class="page-description">{{ t("pages.components.description") }}</p>
    </header>

    <section class="lesson-content">
      <h2>{{ t("pages.components.sectionTitle") }}</h2>
      <p>{{ t("pages.components.paragraph") }}</p>
      <ul>
        <li>{{ t("pages.components.pointOne") }}</li>
        <li>{{ t("pages.components.pointTwo") }}</li>
        <li>{{ t("pages.components.pointThree") }}</li>
      </ul>
      <p>{{ t("pages.components.note") }}</p>
    </section>
  </article>
</template>

<script setup lang="ts">
const { t } = useI18n();

useHead(() => ({
  title: t("pages.components.title"),
  meta: [{ name: "description", content: t("pages.components.description") }],
}));
</script>

<style lang="scss" scoped>
.lesson-content {
  li::marker {
    color: #21805e;
  }
}
</style>
