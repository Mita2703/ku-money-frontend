<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card w-full max-w-md bg-base-100 shadow-xl p-8">
      <h1 class="text-3xl font-bold text-center">Login</h1>
      <p class="mt-2 text-center text-gray-500">Masuk ke akun kamu</p>

      <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">

        <!-- Email -->
        <div class="form-control">
          <label class="label">Email</label>
          <input
            v-model="email"
            type="email"
            class="input input-bordered"
            required
          />
        </div>

        <!-- Password -->
        <div class="form-control">
          <label class="label">Password</label>
          <input
            v-model="password"
            type="password"
            class="input input-bordered"
            required
          />
        </div>

        <!-- Submit -->
        <button class="btn btn-primary w-full mt-4" :disabled="isLoading">
          {{ isLoading ? "Loading..." : "Login" }}
        </button>
      </form>

      <p class="mt-4 text-center text-sm">
        Belum punya akun?
        <router-link to="/auth/register" class="text-primary font-semibold">
          Daftar
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const email = ref("")
const password = ref("")
const isLoading = ref(false)

const handleSubmit = async () => {
  isLoading.value = true

  // nanti integrasikan ke API auth
  console.log("Login...", { email: email.value, password: password.value })

  setTimeout(() => {
    isLoading.value = false
  }, 1500)
}
</script>
  