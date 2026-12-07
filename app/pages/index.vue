<template>
  <div id="top" class="home-page">
    <section class="page-intro">
      <h1>{{ t("home.title") }}</h1>
      <p class="page-description">{{ t("home.description") }}</p>
    </section>

    <section class="page-list" :aria-label="t('home.linksLabel')">
      <h2>{{ t("home.linksTitle") }}</h2>
      <NuxtLink class="page-link" to="/vue-temelleri">
        <span class="page-link-number">01</span>
        <span class="page-link-copy">
          <span class="page-link-title">{{ t("home.basicsTitle") }}</span>
          <span class="page-link-description">
            {{ t("home.basicsDescription") }}
          </span>
        </span>
        <span class="page-link-arrow" aria-hidden="true">↗</span>
      </NuxtLink>
      <NuxtLink class="page-link" to="/bilesenler">
        <span class="page-link-number">02</span>
        <span class="page-link-copy">
          <span class="page-link-title">{{ t("home.componentsTitle") }}</span>
          <span class="page-link-description">
            {{ t("home.componentsDescription") }}
          </span>
        </span>
        <span class="page-link-arrow" aria-hidden="true">↗</span>
      </NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

useHead(() => ({
  title: t("home.title"),
  meta: [{ name: "description", content: t("home.description") }],
}));
</script>

<style lang="scss" scoped>
.page-link {
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #bdd7c0;
    box-shadow: 0 10px 24px rgb(24 59 53 / 7%);
  }
}
</style>
