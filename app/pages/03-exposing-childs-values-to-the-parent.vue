<template>
  <article id="top" class="lesson-page">
    <NuxtLink class="back-link" to="/">← {{ t("pages.backHome") }}</NuxtLink>
    <header class="page-intro">
      <h1>{{ t("pages.exposing.title") }}</h1>
    </header>
  </article>
</template>

<script setup lang="ts">
const { t } = useI18n();

useHead(() => ({
  title: t("pages.exposing.title"),
  meta: [{ name: "description", content: t("pages.exposing.description") }],
}));
</script>
