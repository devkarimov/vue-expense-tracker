<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { computed } from 'vue';
import ruRU from 'ant-design-vue/es/locale/ru_RU';

const router = useRouter();
const route = useRoute();
const selectedKey = computed(() => route.path);
const locale = ruRU;

function navigate(path: string) { 
  if (route.path !== path) {
    router.push(path);
  }
}
</script>

<template>
  <a-config-provider :locale="locale">
    <a-layout style="min-height: 100vh">
    <a-layout-header>
      <a-menu theme="dark" mode="horizontal" :selectedKeys="[selectedKey]">
        <a-menu-item key="/" @click="() => navigate('/')">Главная</a-menu-item>
        <a-menu-item key="/transactions" @click="() => navigate('/transactions')">Транзакции</a-menu-item>
        <a-menu-item key="/analytics" @click="() => navigate('/analytics')">Аналитика</a-menu-item>
      </a-menu>
    </a-layout-header>
    <a-layout-content>
      <div class="container">
        <router-view />
      </div>
    </a-layout-content>
  </a-layout>
  </a-config-provider>
</template>

<style scoped>
.a-layout-header { background: #001529; }
.a-menu-item { font-size: 16px; }
.container { max-width: 980px; margin: 24px auto; padding: 0 16px; }
</style>
