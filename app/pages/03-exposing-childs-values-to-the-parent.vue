<template>
  <article id="top" class="lesson-page">
    <NuxtLink class="back-link" to="/">← {{ t("pages.backHome") }}</NuxtLink>
    <header class="page-intro">
      <h1>{{ t("pages.exposing.title") }}</h1>
      <i18n-t
        keypath="pages.exposing.description"
        tag="p"
        class="page-description"
      >
        <template #code><code class="inline-code">defineExpose</code></template>
      </i18n-t>
    </header>

    <section class="lesson-content">
      <h2>{{ t("pages.exposing.exampleTitle") }}</h2>
      <div class="lesson-example">
        <pre><code>&lt;!-- Parent.vue --&gt;
&lt;template&gt;
  &lt;button @click="incrementChild"&gt;Increment child&lt;/button&gt;
  &lt;Child03 ref="child03" /&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { useTemplateRef } from "vue";
import Child03 from "./Child03.vue";

const child03 = useTemplateRef&lt;InstanceType&lt;typeof Child03&gt;&gt;("child03");

function incrementChild() {
  child03.value?.increment();
}
&lt;/script&gt;

&lt;!-- Child03.vue --&gt;
&lt;template&gt;
  &lt;p&gt;Count: &#123;&#123; count &#125;&#125;&lt;/p&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref } from "vue";

const count = ref(0);

function increment() {
  count.value += 1;
}

defineExpose({ increment });
&lt;/script&gt;</code></pre>
      </div>
    </section>

    <section class="child-preview">
      <button type="button" @click="incrementChild">
        {{ t("pages.exposing.incrementButton") }}
      </button>
      <Child03 ref="child03" />
    </section>
  </article>
</template>

<script setup lang="ts">
import { useTemplateRef } from "vue";
import Child03 from "~/components/Child03.vue";

const { t } = useI18n();
const child03 = useTemplateRef<InstanceType<typeof Child03>>("child03");

function incrementChild() {
  child03.value?.increment();
}

useHead(() => ({
  title: t("pages.exposing.title"),
  meta: [{ name: "description", content: t("pages.exposing.description") }],
}));
</script>

<style lang="scss" scoped>
.child-preview {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  button {
    padding: 8px 12px;
    border: 1px solid #8eaa97;
    border-radius: 6px;
    background: #fff;
    color: #183b35;
    cursor: pointer;
  }
}

.inline-code {
  padding: 2px 5px;
  border-radius: 4px;
  background: #e7f1e5;
  color: #176f53;
  font-family: "DM Mono", monospace;
  font-size: 0.9em;
}
</style>
