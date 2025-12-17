import { createRouter, createWebHistory } from "vue-router"

const routes = [
  // Landing
  { path: "/", component: () => import("@/views/pages/landing/HomePage.vue") },
  { path: "/about", component: () => import("@/views/pages/landing/AboutPage.vue") },
  { path: "/pricing", component: () => import("@/views/pages/landing/PricingPage.vue") },

  // Auth
  { path: "/auth/login", component: () => import("@/views/pages/auth/LoginPage.vue") },
  { path: "/auth/register", component: () => import("@/views/pages/auth/RegisterPage.vue") },
  { path: "/auth/verify-email", component: () => import("@/views/pages/auth/VerifyEmailPage.vue") },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
