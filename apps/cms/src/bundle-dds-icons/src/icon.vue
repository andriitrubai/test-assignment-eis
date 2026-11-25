<script setup lang="ts">
import { computed } from "vue";

import { icons } from "./icons";

const props = defineProps<{ name: string; selected?: boolean }>();

const markup = computed(() => icons[props.name] ?? "");
</script>

<template>
  <span v-if="markup" class="icon" :class="{ selected }" v-html="markup" />
</template>

<style scoped>
.icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  font-size: 0;
  line-height: 0;
  vertical-align: middle;
  color: inherit;
}

.icon.selected {
  color: var(--project-color);
}

.icon :deep(svg) {
  display: block;
  width: 24px;
  height: 24px;
}
</style>
