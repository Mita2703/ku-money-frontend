<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card w-full max-w-md bg-base-100 shadow-xl p-8">
      <h1 class="text-3xl font-bold text-center">Register</h1>
      <p class="mt-2 text-center text-gray-500">Buat akun baru</p>

      <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">

        <!-- Name -->
        <div class="form-control">
          <label class="label">Nama Lengkap</label>
          <input
            v-model="name"
            type="text"
            class="input input-bordered"
            required
          />
        </div>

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
          {{ isLoading ? "Loading..." : "Daftar" }}
        </button>
      </form>

      <p class="mt-4 text-center text-sm">
        Sudah punya akun?
        <router-link to="/auth/login" class="text-primary font-semibold">
          Masuk
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const name = ref("")
const email = ref("")
const password = ref("")
const isLoading = ref(false)

const handleSubmit = async () => {
  isLoading.value = true

  console.log("Register...", {
    name: name.value,
    email: email.value,
    password: password.value,
  })

  setTimeout(() => {
    isLoading.value = false
  }, 1500)
}
</script>
