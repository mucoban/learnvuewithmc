<template>
  <div class="holder">
    <div class="title">Child02.vue</div>
    <p>Hi, my name is {{ props.name }}</p>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    name?: string;
  }>(),
  {
    name: "Guest",
  },
);
</script>

<style lang="scss" scoped>
.title {
  font-size: 14px;
  font-weight: 700;
}

.holder {
  padding: 16px;
  border: 1px dashed #8eaa97;
  border-radius: 8px;
  margin-bottom: 10px;
}
</style>
