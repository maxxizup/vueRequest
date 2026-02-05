<script setup lang="ts">
interface Props {
  options: string[];
  modelValue: string | null;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>();

const isVisible = ref(false);
const selectRef = ref<HTMLElement | null>(null);

const selectOption = (option: string): void => {
  emit('update:modelValue', option);
  isVisible.value = false;
}

const toggleVisible = () => {
  isVisible.value = !isVisible.value;
}

const onClickOutside = (e: MouseEvent) => {
  if (!isVisible.value) return
  if (!selectRef.value?.contains(e.target as Node)) {
    isVisible.value = false
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div @click="toggleVisible" :class="$style.select" ref="selectRef">
    <p
        :class="[
            $style.selectPlaceholder,
            {[$style.selected]: modelValue}
            ]"
    >
      {{ modelValue || 'Select' }}
    </p>
    <img :class="$style.selectImg" src="/chevron-down.svg" alt="chevron-down">
    <div v-if="isVisible" :class="$style.selectOptions">
      <ul>
        <li
            :class="[
                $style.option,
                {[$style.selectedOption]: modelValue === option}
                ]"
            v-for="option in props.options"
            :key="option"
            @click.stop="selectOption(option)"
        >
          {{ option }}
          <img
              v-if="modelValue === option"
              :class="$style.selectOptionImg"
              src="/check.svg" alt="check"
          >
        </li>
      </ul>
    </div>
  </div>
</template>

<style module lang="scss">
.select {
  width: 100%;
  height: 100%;
  padding: 8px 8px 8px 12px;
  border: 1px solid #D9D9D9;
  border-radius: 8px;
  max-height: 36px;
  background: var(--bg-secondary-color);
  position: relative;
  cursor: pointer;
}

.selectPlaceholder {
  display: flex;
  align-items: center;
  height: 100%;
  color: var(--text-tertiary-color);
  font-size: var(--font-size-s);
}

.selectImg {
  position: absolute;
  top: 8px;
  left: 395px;
}

.selectOptions {
  position: absolute;
  top: 43px;
  left: 0;
  border-radius: 12px;
  padding: 8px;
  width: 220px;
  background: var(--bg-secondary-color);
  box-shadow: 0 3px 12px 0 rgba(0, 0, 0, 0.15);
  z-index: 10;
}

.option {
  width: 100%;
  height: 40px;
  padding: 8px 12px;
  color: var(--text-primary-color);
  font-size: var(--font-size-m);
  line-height: 150%;
  cursor: pointer;
  list-style: none;
  position: relative;
}

.selectOptionImg {
  position: absolute;
  top: 8px;
  left: 180px;
}

.option:hover {
  color: var(--accent-color)
}

.selected {
  color: var(--text-primary-color);
}

.selectedOption {
  color: var(--accent-color);
}
</style>
