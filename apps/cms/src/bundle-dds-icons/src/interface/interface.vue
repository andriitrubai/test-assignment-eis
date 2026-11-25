<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";

import Icon from "../icon.vue";
import { icons } from "../icons";

defineProps<{ value: string | null; disabled?: boolean }>();

const emit = defineEmits<{ input: [value: string | null] }>();

const { t } = useI18n();
const query = ref("");
const menuActive = ref(false);

const groups = ["Icon", "Pictogram", "Flag"] as const;

const visible = computed(() => {
  const needle = query.value.trim().toLowerCase();

  return groups
    .map((group) => ({
      group,
      names: Object.keys(icons).filter(
        (name) => name.startsWith(`${group}.`) && (needle === "" || name.toLowerCase().includes(needle)),
      ),
    }))
    .filter((entry) => entry.names.length > 0);
});

const setIcon = (name: string | null) => {
  query.value = "";
  emit("input", name);
  menuActive.value = false;
};

const onClickInput = (event: MouseEvent, toggle: () => void) => {
  if ((event.target as HTMLElement).tagName === "INPUT") toggle();
};

const onKeydownInput = (event: KeyboardEvent, activate: () => void) => {
  const systemKey = event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.key === "Tab";
  if (!event.repeat && !systemKey && (event.target as HTMLElement).tagName === "INPUT") activate();
};
</script>

<template>
  <v-menu v-model="menuActive" attached :disabled="disabled" no-focus-return>
    <template #activator="{ active, activate, deactivate, toggle }">
      <v-input
        v-model="query"
        :disabled="disabled"
        :nullable="false"
        :placeholder="value ?? t('interfaces.select-icon.search_for_icon')"
        :class="{ 'has-value': value }"
        @click="onClickInput($event, toggle)"
        @keydown="onKeydownInput($event, activate)"
      >
        <template v-if="value" #prepend>
          <Icon :name="value" selected @click="toggle" />
        </template>

        <template #append>
          <div class="item-actions">
            <v-remove
              v-if="value !== null"
              deselect
              @action="
                () => {
                  setIcon(null);
                  deactivate();
                }
              "
            />
            <v-icon
              v-else
              clickable
              name="expand_more"
              class="open-indicator"
              :class="{ open: active }"
              @click="toggle"
            />
          </div>
        </template>
      </v-input>
    </template>

    <div class="content">
      <v-list v-if="visible.length === 0">
        <v-list-item disabled>{{ t("no_results") }}</v-list-item>
      </v-list>
      <template v-for="entry in visible" v-else :key="entry.group">
        <v-divider>{{ entry.group }}</v-divider>
        <div class="grid">
          <button
            v-for="name in entry.names"
            :key="name"
            type="button"
            class="choice"
            :class="{ active: name === value }"
            :title="name"
            @click="setIcon(name)"
          >
            <Icon :name="name" :selected="name === value" />
          </button>
        </div>
      </template>
    </div>
  </v-menu>
</template>

<style scoped>
.item-actions {
  display: flex;
  gap: 4px;
  color: var(--theme--foreground-subdued);
}

.v-input.has-value {
  --v-input-placeholder-color: var(--theme--primary);
}

.v-input :deep(.prepend) {
  display: flex;
  align-items: center;
}

.v-input.has-value:focus-within {
  --v-input-placeholder-color: var(--theme--form--field--input--foreground-subdued);
}

.content {
  padding: 8px;
}

.content :deep(.v-divider) {
  --v-divider-label-color: var(--theme--foreground-subdued);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, 24px);
  gap: 8px;
  justify-content: start;
  margin: 8px 0;
}

.choice {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--theme--form--field--input--foreground-subdued);
}

.choice:hover {
  color: var(--theme--primary);
}

.open-indicator {
  transform: scaleY(1);
  transition: transform var(--fast) var(--transition);
}

.open-indicator.open {
  transform: scaleY(-1);
}
</style>
