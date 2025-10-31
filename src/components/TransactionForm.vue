<template>
  <a-modal v-model:open="isVisible" :title="title" @ok="onSubmit" @cancel="onCancel" :confirmLoading="loading" okText="ОК" cancelText="Отмена">
    <a-form :model="form" :rules="rules" ref="formRef" :labelCol="{ span: 6 }" :wrapperCol="{ span: 18 }">
      <a-form-item label="Тип" name="type">
        <a-radio-group v-model:value="form.type" name="type" aria-label="Тип транзакции">
          <a-radio value="income" id="form_item_type">Доход</a-radio>
          <a-radio value="expense">Расход</a-radio>
        </a-radio-group>
      </a-form-item>
      <a-form-item label="Категория" name="category">
        <a-input v-model:value="form.category" id="form_item_category" />
      </a-form-item>
      <a-form-item label="Сумма" name="amount">
        <a-input-number v-model:value="form.amount" :min="0.01" style="width:100%;" id="form_item_amount" />
      </a-form-item>
      <a-form-item label="Дата" name="date">
        <a-date-picker v-model:value="form.date" style="width:100%;" format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" id="form_item_date" />
      </a-form-item>
      <a-form-item label="Комментарий" name="comment">
        <a-input v-model:value="form.comment" id="form_item_comment" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import dayjs from 'dayjs';
import type { TransactionType, Transaction } from '../types/transaction';

const props = defineProps<{
  visible: boolean;
  transaction?: Transaction | null;
}>();

const emit = defineEmits(['submit', 'cancel', 'update:visible']);

const isVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => {
    emit('update:visible', value);
    if (!value) {
      resetForm();
    }
  }
});

const formRef = ref();
const loading = ref(false);
const form = ref({
  type: 'expense' as TransactionType,
  amount: 0,
  category: '',
  date: dayjs().format('YYYY-MM-DD'),
  comment: '',
});

watch(
  () => props.transaction,
  transaction => {
    if (transaction) {
      form.value = {
        type: transaction.type,
        amount: transaction.amount,
        category: transaction.category,
        date: transaction.date,
        comment: transaction.comment || '',
      };
    } else {
      form.value = {
        type: 'expense',
        amount: 0,
        category: '',
        date: dayjs().format('YYYY-MM-DD'),
        comment: '',
      };
    }
  },
  { immediate: true }
);

const rules = {
  type: [{ required: true, message: 'Выберите тип', trigger: 'change' }],
  amount: [
    { required: true, message: 'Введите сумму', trigger: 'change' },
    { type: 'number', min: 0.01, message: 'Сумма должна быть больше 0', trigger: 'change' },
  ],
  category: [{ required: true, message: 'Введите категорию', trigger: 'blur' }],
  date: [{ required: true, message: 'Выберите дату', trigger: 'change' }],
};

const title = computed(() => (props.transaction ? 'Редактировать транзакцию' : 'Добавить транзакцию'));

function resetForm() {
  form.value = {
    type: 'expense',
    amount: 0,
    category: '',
    date: dayjs().format('YYYY-MM-DD'),
    comment: '',
  };

  formRef.value?.clearValidate();
}

async function onSubmit() {
  loading.value = true;
  try {
    await formRef.value.validate();
    emit('submit', { ...form.value });
    emit('update:visible', false);
  } finally {
    loading.value = false;
  }
}

function onCancel() {
  emit('update:visible', false);
  emit('cancel');
}
</script>

<style scoped>
</style>

