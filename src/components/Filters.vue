<template>
  <div>
    <a-row :gutter="8" style="margin-bottom: 12px">
      <a-col>
        <a-select v-model:value="model.type" style="width: 140px" placeholder="Тип" allow-clear>
          <a-select-option value="income">Доход</a-select-option>
          <a-select-option value="expense">Расход</a-select-option>
        </a-select>
      </a-col>
      <a-col>
        <a-date-picker v-model:value="month" picker="month" placeholder="Месяц" style="width: 140px" />
      </a-col>
      <a-col>
        <a-input v-model:value="model.category" placeholder="Категория" style="width: 160px" />
      </a-col>
      <a-col>
        <a-input-search v-model:value="model.search" placeholder="Поиск" style="width: 200px" />
      </a-col>
      <a-col>
        <a-button @click="clear">Сбросить</a-button>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import dayjs, { Dayjs } from 'dayjs';
import type { TransactionFilters } from '../types/transaction';

const props = defineProps<{
  modelValue?: TransactionFilters;
}>();
const emit = defineEmits(['update:modelValue', 'change']);

const model = computed<TransactionFilters>({
  get() { 
    return props.modelValue ?? {}; 
  },
  set(value) { 
    emit('update:modelValue', value);
  }
});

const month = computed<Dayjs | null>({
  get() { 
    return model.value.date ? dayjs(model.value.date) : null; 
  },
  set(value) { 
    const updated = { ...model.value };
    updated.date = value ? value.format('YYYY-MM') : undefined;
    emit('update:modelValue', updated);
  }
});

function clear() {
  emit('update:modelValue', {});
}
</script>
