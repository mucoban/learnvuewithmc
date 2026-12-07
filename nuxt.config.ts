// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.scss"],
  modules: ["@nuxtjs/i18n"],
  i18n: {
    defaultLocale: "tr",
    strategy: "no_prefix",
    langDir: "locales",
    locales: [
      { code: "tr", language: "tr-TR", name: "Türkçe", file: "tr.json" },
      { code: "en", language: "en-US", name: "English", file: "en.json" },
    ],
  },
});
