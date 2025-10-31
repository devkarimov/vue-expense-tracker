<template>
  <div>
    <BalanceCards />
    <a-button type="primary" @click="showForm = true" style="margin: 16px 0 20px 0">Добавить транзакцию</a-button>
    <TransactionForm v-model:visible="showForm" @submit="handleAdd" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTransactionStore } from '../stores/transactionStore';
import BalanceCards from '../components/BalanceCards.vue';
import TransactionForm from '../components/TransactionForm.vue';
import { notification } from 'ant-design-vue';
import type { Transaction } from '../types/transaction';

type NewTransaction = Omit<Transaction, 'id'>;

const showForm = ref(false);
const store = useTransactionStore();

function handleAdd(newTransaction: NewTransaction) {
  const transaction: Transaction = {
    ...newTransaction,
    id: crypto.randomUUID(),
  };
  
  store.add(transaction);
  notification.success({ message: 'Транзакция добавлена' });
}
</script>

