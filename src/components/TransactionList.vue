<template>
  <div>
    <a-table :columns="columns" :data-source="items" rowKey="id" :pagination="{ pageSize: 10 }" :locale="{ emptyText: 'Нет данных' }">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'actions'">
          <a-space>
            <a-button type="link" size="small" @click="$emit('edit', record)">Редактировать</a-button>
            <a-popconfirm title="Удалить эту транзакцию?" @confirm="$emit('delete', record.id)">
              <a-button type="link" danger size="small">Удалить</a-button>
            </a-popconfirm>
          </a-space>
        </template>
        <template v-else-if="column.key === 'type'">
          <a-tag color="blue" v-if="record.type === 'income'">Доход</a-tag>
          <a-tag color="red" v-else>Расход</a-tag>
        </template>
        <template v-else-if="column.key === 'amount'">
          <span>{{ formatCurrency(Number(record.amount)) }}</span>
        </template>
        <template v-else-if="column.key === 'date'">
          <span>{{ formatISODate(record.date) }}</span>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup lang="ts">
import type { Transaction } from '../types/transaction';
import { formatCurrency, formatISODate } from '../utils/format';

defineProps<{ items: Transaction[] }>();

defineEmits<{
  (e: 'edit', record: Transaction): void;
  (e: 'delete', id: string): void;
}>();

const columns = [
  { title: 'Дата', dataIndex: 'date', key: 'date', sorter: (a: Transaction, b: Transaction) => a.date.localeCompare(b.date) },
  { title: 'Категория', dataIndex: 'category', key: 'category', sorter: (a: Transaction, b: Transaction) => a.category.localeCompare(b.category) },
  { title: 'Сумма', dataIndex: 'amount', key: 'amount', sorter: (a: Transaction, b: Transaction) => a.amount - b.amount },
  { title: 'Тип', dataIndex: 'type', key: 'type', sorter: (a: Transaction, b: Transaction) => a.type.localeCompare(b.type) },
  { title: 'Комментарий', dataIndex: 'comment', key: 'comment' },
  { title: 'Действия', key: 'actions' }
];
</script>

