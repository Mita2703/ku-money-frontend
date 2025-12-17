<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200">
    <div class="card w-full max-w-md bg-base-100 shadow-xl p-8 text-center">
      <h1 class="text-3xl font-bold">Verifikasi Email</h1>
      <p class="mt-2 text-gray-500">
        Kami telah mengirimkan email verifikasi ke alamat email kamu.
      </p>

      <button class="btn btn-primary w-full mt-6" @click="resendEmail" :disabled="loading">
        {{ loading ? "Mengirim..." : "Kirim Ulang Email" }}
      </button>

      <p class="mt-4 text-sm">
        Sudah verifikasi?
        <router-link to="/auth/login" class="text-primary font-semibold">
          Login Sekarang
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

const loading = ref(false)

const resendEmail = () => {
  loading.value = true
  console.log("Resend verification email...")

  setTimeout(() => {
    loading.value = false
  }, 1500)
}
</script>
