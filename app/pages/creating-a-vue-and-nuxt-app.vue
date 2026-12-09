<template>
  <article id="top" class="lesson-page">
    <NuxtLink class="back-link" to="/">← {{ t("pages.backHome") }}</NuxtLink>
    <header class="page-intro">
      <h1>{{ t("pages.createApp.title") }}</h1>
    </header>

    <section class="lesson-content">
      <p>{{ t("pages.createApp.intro") }}</p>
      <p>{{ t("pages.createApp.requirements") }}</p>
      <div class="lesson-example">
        <div class="lesson-example-toolbar">
          <span>{{ t("pages.createApp.packageManagerLabel") }}</span>
          <div
            class="package-manager-switch"
            role="group"
            :aria-label="t('pages.createApp.packageManagerLabel')"
          >
            <button
              type="button"
              :aria-pressed="packageManager === 'npm'"
              @click="packageManager = 'npm'"
            >
              npm
            </button>
            <button
              type="button"
              :aria-pressed="packageManager === 'pnpm'"
              @click="packageManager = 'pnpm'"
            >
              pnpm
            </button>
          </div>
        </div>
        <pre aria-live="polite"><code>{{ packageManager }} create nuxt@latest &lt;project-name&gt;</code></pre>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import { ref } from "vue";

const { t } = useI18n();
const packageManager = ref<"npm" | "pnpm">("pnpm");

useHead(() => ({
  title: t("pages.createApp.title"),
  meta: [{ name: "description", content: t("pages.createApp.description") }],
}));
</script>
