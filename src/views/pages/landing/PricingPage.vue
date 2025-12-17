<template>
  <div class="container mx-auto py-20">
    <h1 class="text-4xl font-bold text-center mb-10">Pilih Paket Langganan</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

      <!-- Free -->
      <div class="card bg-base-100 shadow p-6 text-center">
        <h2 class="text-2xl font-bold">Free</h2>
        <p class="mt-2 text-gray-500">Cocok untuk pemula</p>
        <div class="text-4xl font-bold my-6">Rp0</div>
        <button class="btn btn-primary w-full">Pilih</button>
      </div>

      <!-- Pro -->
      <div class="card bg-base-100 shadow p-6 text-center border border-primary">
        <h2 class="text-2xl font-bold">Pro</h2>
        <p class="mt-2 text-gray-500">Untuk pengguna serius</p>
        <div class="text-4xl font-bold my-6">Rp25.000/bulan</div>
        <button class="btn btn-primary w-full">Pilih</button>
      </div>

      <!-- Unlimited -->
      <div class="card bg-base-100 shadow p-6 text-center">
        <h2 class="text-2xl font-bold">Unlimited</h2>
        <p class="mt-2 text-gray-500">Semua fitur tanpa batas</p>
        <div class="text-4xl font-bold my-6">Rp49.000/bulan</div>
        <button class="btn btn-primary w-full">Pilih</button>
      </div>

    </div>
  </div>
</template>

<script setup>
</script>
