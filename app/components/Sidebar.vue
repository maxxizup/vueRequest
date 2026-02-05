<script setup lang="ts">
import Button from "~/components/ui/Button.vue";

defineProps<{
  collapsed: boolean;
}>()

const emit = defineEmits<{
  (e: 'toggle'): void;
}>()
</script>

<template>
  <div :class="[
      $style.sidebar,
      {[$style.collapsed]: collapsed},
      ]">
    <div :class="$style.sidebarHeader">
      <Button @click="emit('toggle')">
        <img
            :class="[
              $style.toggleIcon,
              {[$style.collapsedToggle]: collapsed}
              ]"
            src="/sidebar-arrow.svg" alt="sidebar-arrow"
        >
      </Button>
    </div>
    <div :class="$style.sidebarMenu">
      <div :class="$style.sidebarMenuItem">
        <NuxtLink
            to="/"
            :class="[$style.sidebarLink,
            {[$style.collapsedLink]: collapsed}
            ]"
        >
          <div :class="[$style.sidebarImg,
          {[$style.collapsedSidebarImg]: collapsed}
          ]">
            <img src="/goods-grid.svg" alt="goods-grid"/>
          </div>
          <span v-if="!collapsed">Заявки</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style module lang="scss">
.sidebar {
  background: var(--bg-secondary-color);
  width: var(--sidebar-width);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  transition: width 0.2s;
}

.sidebarHeader {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 18px;
  width: 100%;
  height: 68px;
}

.sidebarMenu {
  display: flex;
  flex-direction: column;
  width: 100%;
  flex: 1;
}

.sidebarMenuItem {
  height: 68px;
  padding: 12px 0px;
}

.sidebarLink {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-left: 2px solid var(--accent-color);
  font-family: var(--font-family-main);
  font-size: var(--font-size-m);
  color: var(--accent-color);
  line-height: 150%;
  text-decoration: none;
}

.collapsed {
  width: var(--sidebar-width-collapsed);
}

.toggleIcon {
  transition: transform 0.5s ease;
}

.collapsedToggle {
  transform: rotate(180deg);
}

.collapsedLink {
  height: 100%;
  display: flex;
  padding: 0px 12px;
}

.sidebarImg {
  display: flex;
  justify-content: center;
  border-radius: 8px;
}

.collapsedSidebarImg {
  background: rgba(255, 247, 218, 0.7);
  min-width: 36px;
  min-height: 36px;
}
</style>
