import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory('/web1/'),
  routes: [
    { path: '/',  redirect: '/home' },
    { path: '/home', name: 'home', component: HomeView },
  ]
})

export default router
