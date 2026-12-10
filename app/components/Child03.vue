<template>
  <div class="holder">
    <div class="title">Child03.vue</div>
    <p>Count: {{ count }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);

function increment() {
  count.value += 1;
}

defineExpose({
  increment,
});
</script>

<style lang="scss" scoped>
.holder {
  padding: 16px;
  border: 1px dashed #8eaa97;
  border-radius: 8px;
}

.title {
  font-size: 14px;
  font-weight: 700;
}

button {
  padding: 6px 10px;
  border: 1px solid #8eaa97;
  border-radius: 6px;
  background: #fff;
  color: #183b35;
  cursor: pointer;
}
</style>
