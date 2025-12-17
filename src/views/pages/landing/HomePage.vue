<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="py-20 container mx-auto text-center">
      <h1 class="text-5xl font-bold">Kelola Keuangan Lebih Mudah</h1>
      <p class="mt-4 text-lg">Aplikasi manajemen keuangan modern untuk semua kebutuhanmu.</p>

      <router-link 
        to="/pricing"
        class="btn btn-primary mt-8"
      >
        Lihat Paket
      </router-link>
    </section>

    <!-- Features -->
    <section class="py-16 bg-base-200">
      <div class="container mx-auto">
        <h2 class="text-3xl font-bold text-center mb-10">Fitur Unggulan</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card bg-base-100 p-6 shadow">
            <h3 class="font-bold text-xl">Dashboard Analytics</h3>
            <p class="mt-2">Lihat statistik keuangan dengan grafik interaktif.</p>
          </div>

          <div class="card bg-base-100 p-6 shadow">
            <h3 class="font-bold text-xl">Manajemen Dompet</h3>
            <p class="mt-2">Kelola banyak dompet sekaligus dengan mudah.</p>
          </div>

          <div class="card bg-base-100 p-6 shadow">
            <h3 class="font-bold text-xl">Pencatatan Transaksi</h3>
            <p class="mt-2">Catat pemasukan dan pengeluaran dengan cepat.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-6 text-center text-sm text-gray-500">
      © 2025 KU-Money. All rights reserved.
    </footer>
  </div>
</template>

<script setup>
</script>
