<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="header-inner">
        <NuxtLink class="brand" to="/" aria-label="Learn Vue with MC ana sayfa">
          <span class="brand-mark">&lt;v/&gt;</span>
          <span>learnvue<span class="brand-light">withmc</span></span>
        </NuxtLink>

        <nav class="main-nav" :aria-label="t('nav.aria')">
          <NuxtLink to="/vue-temelleri">{{ t("nav.basics") }}</NuxtLink>
          <NuxtLink to="/bilesenler">{{ t("nav.components") }}</NuxtLink>
        </nav>

        <label class="language-picker">
          <span class="sr-only">{{ t("nav.language") }}</span>
          <span aria-hidden="true">◎</span>
          <select
            :value="locale"
            :aria-label="t('nav.language')"
            @change="changeLocale"
          >
            <option
              v-for="item in availableLocales"
              :key="item.code"
              :value="item.code"
            >
              {{ item.name }}
            </option>
          </select>
        </label>
      </div>
    </header>

    <main class="site-main">
      <slot />
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <NuxtLink class="brand footer-brand" to="/">
          <span class="brand-mark">&lt;v/&gt;</span>
          <span>learnvue<span class="brand-light">withmc</span></span>
        </NuxtLink>
        <p>{{ t("footer.tagline") }}</p>
        <div class="footer-meta">
          <span>© {{ new Date().getFullYear() }} learnvuewithmc</span>
          <NuxtLink to="/">{{ t("footer.home") }} ↑</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale, t } = useI18n();
const availableLocales = computed(() => locales.value);

async function changeLocale(event: Event) {
  await setLocale((event.target as HTMLSelectElement).value);
}
</script>

<style lang="scss" scoped>
.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-main {
  flex: 1;
}
</style>
