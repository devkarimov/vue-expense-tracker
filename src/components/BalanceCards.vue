<template>
  <div>
    <a-row :gutter="16">
      <a-col :span="8">
        <a-card title="Доход">{{ formattedIncome }}</a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="Расход">{{ formattedExpense }}</a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="Баланс">{{ formattedNet }}</a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useTransactionStore } from '../stores/transactionStore';
import { computed } from 'vue';
import { formatCurrency } from '../utils/format';

const { balance } = storeToRefs(useTransactionStore());

const formattedIncome = computed(() => formatCurrency(balance.value.totalIncome));
const formattedExpense = computed(() => formatCurrency(balance.value.totalExpense));
const formattedNet = computed(() => formatCurrency(balance.value.netBalance));
</script>

