<template>
  <div>
    <div style="margin-bottom: 12px; display:flex; gap:8px; align-items:center;">
      <a-button @click="onExport">Экспорт JSON</a-button>
      <a-upload :beforeUpload="beforeUpload" :showUploadList="false">
        <a-button>Импорт JSON</a-button>
      </a-upload>
    </div>
    <Filters v-model:modelValue="filters" />
    <TransactionList :items="filtered" @edit="onEdit" @delete="onDelete" />
    <TransactionForm v-model:visible="editModal" :transaction="editingTransaction" @submit="onSubmit" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Filters from '../components/Filters.vue';
import TransactionList from '../components/TransactionList.vue';
import TransactionForm from '../components/TransactionForm.vue';
import { useTransactionStore } from '../stores/transactionStore';
import { notification } from 'ant-design-vue';
import type { TransactionFilters, Transaction } from '../types/transaction';
import { exportTransactionsToJson, importTransactionsFromFile } from '../utils/jsonIO';

const store = useTransactionStore();
const filters = ref<TransactionFilters>({});
const filtered = computed(() => store.filter(filters.value));

const editModal = ref(false);
const editingTransaction = ref<Transaction | null>(null);

function onEdit(transaction: Transaction) {
  editingTransaction.value = { ...transaction };
  editModal.value = true;
}

function onDelete(id: string) {
  store.remove(id);
  notification.success({ message: 'Транзакция удалена' });
}

function onSubmit(updates: Partial<Transaction>) {
  if (!editingTransaction.value) return;
  
  store.update(editingTransaction.value.id, updates);
  notification.success({ message: 'Транзакция обновлена' });
  editModal.value = false;
}

function onExport() {
  exportTransactionsToJson(store.transactions);
}

async function beforeUpload(file: File) {
  try {
    const imported = await importTransactionsFromFile(file);
    
    const transactionsById = new Map<string, Transaction>();
    
    for (const transaction of store.transactions) {
      transactionsById.set(transaction.id, transaction);
    }
    
    for (const transaction of imported) {
      transactionsById.set(transaction.id, transaction);
    }
    
    store.setAll(Array.from(transactionsById.values()));
    notification.success({ 
      message: `Импортировано транзакций: ${imported.length}`,
      duration: 3
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Неизвестная ошибка';
    notification.error({ 
      message: 'Ошибка импорта',
      description: message,
      duration: 5
    });
  }
  return false;
}
</script>

