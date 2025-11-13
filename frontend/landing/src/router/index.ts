// landing/src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'  // หน้าเดียว

const routes = [
  { path: '/', name: 'landing', component: App }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
  