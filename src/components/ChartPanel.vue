<template>
  <div class="panel">
    <div class="controls">
      <a-date-picker v-model:value="yearPicker" picker="year" format="YYYY" style="width: 120px" />
    </div>

    <div class="chart-wrap">
      <Bar :data="dataMonthly" :options="optionsMonthly" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Bar } from 'vue-chartjs';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js';
import { useTransactionStore } from '../stores/transactionStore';
import dayjs, { Dayjs } from 'dayjs';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const store = useTransactionStore();
const yearPicker = ref<Dayjs>(dayjs());

const MONTHS = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

const monthlyTotals = computed(() => {
  const income = Array(12).fill(0);
  const expense = Array(12).fill(0);
  const selectedYear = yearPicker.value.year();
  
  for (const transaction of store.transactions) {
    const date = dayjs(transaction.date);
    if (!date.isValid() || date.year() !== selectedYear) continue;
    
    const monthIndex = date.month();
    if (transaction.type === 'income') {
      income[monthIndex] += transaction.amount;
    } else {
      expense[monthIndex] += transaction.amount;
    }
  }
  
  return { income, expense };
});

const dataMonthly = computed(() => ({
  labels: MONTHS,
  datasets: [
    { label: 'Доход', backgroundColor: '#1677ff', data: monthlyTotals.value.income },
    { label: 'Расход', backgroundColor: '#ff4d4f', data: monthlyTotals.value.expense },
  ]
}));

const optionsMonthly = { 
  responsive: true, 
  maintainAspectRatio: false, 
  plugins: { 
    legend: { 
      position: 'top' as const 
    } 
  } 
};
</script>

<style scoped>
.panel { max-width: 920px; margin: 0 auto; }
.controls { display:flex; gap:12px; align-items:center; margin-bottom: 12px; flex-wrap: wrap; }
.chart-wrap { height: 520px; }
</style>

