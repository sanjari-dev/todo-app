🔙 Todo API Service (Backend)
=============================

Layanan Backend RESTful yang kuat untuk aplikasi Todo List, dibangun di atas framework **NestJS**. Menyediakan API lengkap untuk operasi CRUD (Create, Read, Update, Delete) serta dokumentasi interaktif via Swagger.

🌟 Fitur Utama
--------------

-   **RESTful Architecture:** Mengikuti standar desain API yang baik.

-   **Swagger UI:** Dokumentasi API otomatis yang interaktif.

-   **Search Capability:** Endpoint untuk mencari tugas berdasarkan kata kunci.

-   **Validation:** Mencegah input data yang tidak valid atau duplikat.

-   **CORS Enabled:** Dikonfigurasi untuk menerima request dari frontend manapun (development mode).

⚠️ Catatan Penting (Penyimpanan Data)
-------------------------------------

Aplikasi ini menggunakan sistem penyimpanan **In-Memory** (Array JavaScript).

-   **Sifat Data:** Volatile (Sementara).

-   **Efek Restart:** Jika server dimatikan atau di-restart, semua data tugas yang telah dibuat akan **hilang/reset** kembali ke data default.

📚 Dokumentasi API (Swagger)
----------------------------

Setelah server berjalan, Anda dapat mengakses dokumentasi lengkap dan mencoba endpoint secara langsung di:

👉 **http://localhost:3000/api**

### Ringkasan Endpoint
![img.png](img.png)


🚀 Cara Menjalankan Project
---------------------------

### 1\. Instalasi

Masuk ke direktori project dan install dependencies:

```
cd todo-app
npm install

```

### 2\. Jalankan Server (Development)

Mode ini akan otomatis me-restart server jika ada perubahan kode:

```
npm run start:dev

```

Server akan berjalan di `http://localhost:3000`.

### 3\. Production Build

Untuk menjalankan versi build produksi:

```
npm run build
npm run start:prod

```

🧪 Testing
----------

Project ini dilengkapi dengan suite testing bawaan NestJS.

```
# unit tests
npm run test

# e2e tests
npm run test:e2e

```

🛠️ Teknologi
-------------

-   [NestJS](https://nestjs.com/ "null") - Framework Node.js

-   TypeScript - Bahasa Pemrograman

-   Jest - Testing Framework

-   Swagger - API Documentation