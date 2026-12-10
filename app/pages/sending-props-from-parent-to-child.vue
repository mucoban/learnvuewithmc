<template>
  <article id="top" class="lesson-page">
    <NuxtLink class="back-link" to="/">← {{ t("pages.backHome") }}</NuxtLink>
    <header class="page-intro">
      <h1>{{ t("pages.components.title") }}</h1>
      <p class="page-description">{{ t("pages.components.description") }}</p>
    </header>

    <section class="lesson-content">
      <div class="lesson-example">
        <pre><code>&lt;!-- Parent.vue --&gt;
&lt;template&gt;
  &lt;Child02 :name="myName" /&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref } from 'vue';

const myName = ref('Ada');
&lt;/script&gt;

&lt;!-- Child02.vue --&gt;
&lt;template&gt;
  &lt;div&gt;Hi, my name is &#123;&#123; props.name &#125;&#125;&lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
const props = defineProps({
  name: String,
});
&lt;/script&gt;</code></pre>
      </div>
      <p>{{ t("pages.components.withDefaultsDescription") }}</p>
      <div class="lesson-example">
        <pre><code>const props = withDefaults(
  defineProps&lt;{
    name?: string;
  }&gt;(),
  {
    name: "Guest",
  },
);</code></pre>
      </div>
      <h2>{{ t("pages.components.examplesTitle") }}</h2>
    </section>

    <section class="child-preview">
      <p>{{ t("pages.components.previewDescription") }}</p>
      <Child02 name="A" />
      <p>{{ t("pages.components.previewBDescription") }}</p>
      <Child02 name="B" />
      <p>{{ t("pages.components.previewDefaultDescription") }}</p>
      <Child02 />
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
