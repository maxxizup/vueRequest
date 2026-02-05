<script setup lang="ts">
</script>
<template>
  <button :class="$style.btn">
    <slot />
  </button>
</template>

<style module lang="scss">
.btn {
  border: none;
  cursor: pointer;
  background: none;
}
</style>
