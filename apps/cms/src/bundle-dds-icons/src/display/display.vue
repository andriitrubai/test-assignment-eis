<script setup lang="ts">
import Icon from "../icon.vue";
import { icons } from "../icons";

defineProps<{ value: string | null }>();
</script>

<template>
  <Icon v-if="value && icons[value]" :name="value" :title="value" selected />
  <span v-else-if="value">{{ value }}</span>
</template>
