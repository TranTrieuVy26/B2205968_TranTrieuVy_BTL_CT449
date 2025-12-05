import { createRouter, createWebHistory } from 'vue-router'

// Tất cả các trang
const routes = [
  { path: '/', redirect: '/login' },    

  { path: '/register', component: () => import('../views/RegisterView.vue') },
  { path: '/login',    component: () => import('../views/LoginView.vue') },

  { path: '/home',   redirect: '/docgias' },
  { path: '/admin',  redirect: '/docgias' },

  { path: '/docgias',     component: () => import('../views/DocGiaView.vue'),     meta: { requiresAuth: true } },
  { path: '/nhanviens',   component: () => import('../views/NhanVienView.vue'),   meta: { requiresAuth: true } },
  { path: '/sachs',       component: () => import('../views/SachView.vue'),       meta: { requiresAuth: true } },
  { path: '/nhaxuatbans', component: () => import('../views/NhaXuatBanView.vue'), meta: { requiresAuth: true } },
  { path: '/muonsach',    component: () => import('../views/MuonSachView.vue'),    meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const isLoggedIn = !!token

  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  } 
  else if (to.path === '/login' && isLoggedIn) {
    next('/docgias')
  } 
  else {
    next()
  }
})

export default router
