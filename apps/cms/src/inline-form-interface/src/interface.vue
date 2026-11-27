<template>
  <div ref="root">
    <v-divider v-if="titleDisplayOptions === 'show_as_divider'" class="divider" :inline-title="false" large>
      {{ fieldName }}
    </v-divider>
  </div>
  <v-notice v-if="!readAllowed" type="warning">You do not have permission to read this record.</v-notice>
  <v-notice v-else-if="!relation" type="warning">{{ t("relationship_not_setup") }}</v-notice>
  <div v-else class="wrapper">
    <v-notice v-if="!isNew && !updateAllowed" type="warning">
      You do not have permission to update this record.
    </v-notice>
    <v-form
      v-model="edits"
      :disabled="disabled"
      :loading="loading"
      :show-no-visible-fields="false"
      :initial-values="initialValues"
      :primary-key="primaryKey"
      :fields="fields"
    />
  </div>
</template>

<script setup lang="ts">
import { useApi, useCollection, useStores } from "@directus/extensions-sdk";
import { computed, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";

const props = withDefaults(
  defineProps<{
    value?: string | number | Record<string, unknown> | null;
    collection: string;
    field: string;
    disabled?: boolean;
    createRelatedItem?: "withContent" | "always";
    titleDisplayOptions?: "default" | "show_as_divider" | "hide";
  }>(),
  {
    value: null,
    disabled: false,
    createRelatedItem: "withContent",
    titleDisplayOptions: "default",
  },
);

const emit = defineEmits<{ input: [value: string | number | Record<string, unknown> | null] }>();

const { t } = useI18n();
const api = useApi();
const { useFieldsStore, useNotificationsStore, usePermissionsStore, useRelationsStore, useUserStore } = useStores();
const fieldsStore = useFieldsStore();
const notifications = useNotificationsStore();
const permissions = usePermissionsStore();
const relationsStore = useRelationsStore();
const userStore = useUserStore();

const relation = computed(() => {
  const info = relationsStore.getRelationsForField(props.collection, props.field)[0];
  const related = info?.related_collection;
  const pk = related ? fieldsStore.getPrimaryKeyFieldForCollection(related)?.field : null;
  if (!info || !related || !pk) return null;
  return { info, related, pk };
});

const primaryKey = computed(() => {
  const pk = relation.value?.pk;
  if (props.value == null || !pk) return "+";
  if (typeof props.value === "object") return (props.value[pk] as string | number | undefined) ?? "+";
  return props.value;
});

const isNew = computed(() => primaryKey.value === "+");
const relatedCollection = computed(() => relation.value?.related ?? null);
const { fields: collectionFields } = useCollection(relatedCollection);

const fields = computed(() => {
  const current = relation.value;
  if (!current) return [];

  const circular = current.info.meta?.one_field;
  let list = collectionFields.value.filter((item) => item.field !== circular);
  if (userStore.isAdmin) return list;

  const readable = permissions.getPermission(current.related, "read")?.fields;
  if (readable && !readable.includes("*")) list = list.filter((item) => readable.includes(item.field));

  const editable = permissions.getPermission(current.related, isNew.value ? "create" : "update")?.fields;
  if (!editable || editable.includes("*")) return list;

  return list.map((item) =>
    editable.includes(item.field) ? item : { ...item, meta: { ...item.meta, readonly: true } },
  );
});

const readAllowed = computed(() =>
  relation.value ? permissions.hasPermission(relation.value.related, "read") : false,
);
const updateAllowed = computed(() => {
  if (!relation.value || isNew.value || userStore.isAdmin) return true;
  return permissions.hasPermission(relation.value.related, "update");
});

const edits = ref<Record<string, unknown>>({});
const loading = ref(false);
const initialValues = ref<Record<string, unknown> | null>(null);

const fetchItem = async () => {
  const current = relation.value;
  if (!current || isNew.value) return;

  loading.value = true;
  const id = current.related.startsWith("directus_") ? primaryKey.value : encodeURIComponent(String(primaryKey.value));
  const base = current.related.startsWith("directus_") ? `/${current.related.slice(9)}` : `/items/${current.related}`;

  try {
    const response = await api.get(`${base}/${id}`);
    initialValues.value = response.data.data;
  } catch (error) {
    const code = (error as { response?: { data?: { errors?: { extensions?: { code?: string } }[] } } }).response?.data
      ?.errors?.[0]?.extensions?.code;
    notifications.add({ title: t(`errors.${code ?? "UNKNOWN"}`), type: "error", code, dialog: true, error });
  } finally {
    loading.value = false;
    edits.value = {};
  }
};

watch(
  [primaryKey, isNew, relation],
  () => {
    if (!isNew.value) fetchItem();
  },
  { immediate: true },
);

watch(
  edits,
  () => {
    const current = relation.value;
    if (!current) return;
    if (Object.keys(edits.value).length === 0 && !(isNew.value && props.createRelatedItem === "always")) return;

    const item = edits.value;
    if (!isNew.value) item[current.pk] = primaryKey.value;
    emit("input", item);
  },
  { deep: true, immediate: true },
);

watch(
  () => props.value,
  (value) => {
    const current = relation.value;
    if (!current || isNew.value) return;
    if (initialValues.value?.[current.pk] === value) fetchItem();
  },
);

const root = ref<HTMLElement>();
const fieldName = ref("");

if (props.titleDisplayOptions === "show_as_divider" || props.titleDisplayOptions === "hide") {
  fieldName.value = fieldsStore.getField(props.collection, props.field)?.name ?? props.field;

  onMounted(() => {
    const menu = root.value?.closest(".field")?.querySelector(".v-menu");
    if (menu instanceof HTMLElement) menu.style.display = "none";
  });
}
</script>

<style scoped>
.divider {
  --v-divider-label-color: var(--project-color);
  --v-divider-color: var(--theme--border-color-subdued);
  margin-top: 40px;
  margin-bottom: var(--theme--form--column-gap);
}

.wrapper > div + div {
  margin-top: var(--form-vertical-gap);
}
</style>
