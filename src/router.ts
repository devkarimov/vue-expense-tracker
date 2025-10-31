import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Dashboard', component: () => import('./views/Dashboard.vue') },
  { path: '/transactions', name: 'Transactions', component: () => import('./views/Transactions.vue') },
  { path: '/analytics', name: 'Analytics', component: () => import('./views/Analytics.vue') },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
