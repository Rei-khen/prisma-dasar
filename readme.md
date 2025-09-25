## Tutorial Lengkap: Memulai Proyek Node.js dengan Prisma dan MySQL dari Awal

Tutorial ini akan memandu Anda melalui proses penyiapan proyek Node.js dari nol yang menggunakan Prisma ORM untuk terhubung dan berinteraksi dengan database MySQL. Di akhir tutorial ini, Anda akan memiliki aplikasi sederhana yang dapat membuat dan membaca data dari database Anda.

### 🔧 Prasyarat

Sebelum memulai, pastikan Anda sudah memiliki:

1.  **Node.js**: Terinstall di komputer Anda (disarankan versi 18 atau lebih baru).
2.  **NPM**: Biasanya terinstall bersama Node.js.
3.  **Database MySQL**: Sebuah server database MySQL yang sedang berjalan dan bisa diakses.

---

### Langkah 1: Inisialisasi Proyek Node.js

Mari kita mulai dengan membuat folder proyek baru dan menginisialisasinya sebagai proyek Node.js.

Buka terminal Anda dan jalankan perintah berikut:

```bash
# Buat folder baru dan masuk ke dalamnya
mkdir belajar-prisma-mysql
cd belajar-prisma-mysql

# Inisialisasi proyek Node.js
npm init -y
```

Perintah ini akan membuat file `package.json` yang akan mengelola dependensi proyek kita.

### Langkah 2: Instalasi Prisma

Selanjutnya, kita akan menginstall dua paket utama dari Prisma.

1.  **Prisma CLI**: Alat bantu baris perintah untuk menjalankan perintah seperti migrasi dan generate. Ini diinstall sebagai _dev dependency_ karena hanya dibutuhkan saat pengembangan.
2.  **Prisma Client**: Pustaka yang akan kita gunakan di dalam kode JavaScript untuk mengirim kueri ke database.

Jalankan perintah ini di terminal:

```bash
# Install Prisma CLI
npm install prisma --save-dev

# Install Prisma Client
npm install @prisma/client
```

### Langkah 3: Inisialisasi Prisma dalam Proyek

Setelah terinstall, kita perlu menginisialisasi Prisma di dalam proyek kita.

```bash
npx prisma init
```

Perintah ini akan secara otomatis membuat:

- Sebuah folder `prisma` yang berisi file `schema.prisma`. Ini adalah "jantung" dari konfigurasi Prisma Anda.
- Sebuah file `.env` di direktori utama. File ini digunakan untuk menyimpan variabel rahasia seperti kata sandi database.

### Langkah 4: Konfigurasi Koneksi ke Database MySQL

Sekarang, kita akan memberitahu Prisma cara terhubung ke database MySQL Anda.

**a. Atur Provider di `schema.prisma`**

Buka file `prisma/schema.prisma`. Secara default, provider-nya adalah `postgresql`. Ganti menjadi `mysql`.

```prisma
// prisma/schema.prisma

datasource db {
  provider = "mysql" // Ganti baris ini
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

**b. Atur URL Koneksi di `.env`**

Buka file `.env` dan isi variabel `DATABASE_URL` dengan informasi koneksi database Anda.

Formatnya adalah: `mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME`

**Contoh:**

```env
# .env

DATABASE_URL="mysql://root:password_anda@localhost:3306/belajar_prisma_db"
```

> ⚠️ **Penting:** Pastikan database (`belajar_prisma_db` dalam contoh ini) sudah Anda buat terlebih dahulu di MySQL. Prisma tidak akan membuat database untuk Anda, hanya tabel di dalamnya.

### Langkah 5: Membuat Model Data

Di dalam file `prisma/schema.prisma`, kita akan mendefinisikan struktur tabel kita. Mari kita buat model sederhana bernama `User`.

Tambahkan model berikut di bawah blok `generator client`:

```prisma
// prisma/schema.prisma

model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String? // Tanda '?' berarti kolom ini opsional (bisa NULL)
  createdAt DateTime @default(now())
}
```

### Langkah 6: Migrasi Database

Setelah model kita siap, saatnya menyinkronkan skema ini dengan database kita. Proses ini disebut migrasi.

Jalankan perintah berikut di terminal:

```bash
npx prisma migrate dev --name init
```

Prisma akan:

1.  Menyimpan skema saat ini.
2.  Membuat file migrasi SQL berdasarkan perubahan skema.
3.  Menjalankan file SQL tersebut di database Anda (membuat tabel `User`).
4.  **Secara otomatis menjalankan `prisma generate`** untuk memastikan Prisma Client Anda selalu ter-update.

### Langkah 7: Menulis Kode untuk Berinteraksi dengan Database

Ini adalah bagian di mana kita akan menggunakan Prisma Client. Buat file baru bernama `index.js` di direktori utama proyek Anda.

Salin dan tempel kode berikut ke dalam `index.js`:

```javascript
// index.js

// 1. Impor Prisma Client
const { PrismaClient } = require("@prisma/client");
/*
catatan :
jika ada error kemungikian besar disebabkan karna pada file schema.prisma pada bagian generator client output. output   = "../generated/prisma"
solusinya kita bisa mengganti menjadi const { PrismaClient } = require("./generated/prisma");
*/

// 2. Inisialisasi Prisma Client
const prisma = new PrismaClient();

// 3. Buat fungsi utama (async) untuk menjalankan kueri
async function main() {
  console.log("🚀 Memulai eksekusi skrip...");

  // Membuat user baru
  console.log('Membuat user baru bernama "Budi"...');
  const newUser = await prisma.user.create({
    data: {
      name: "Budi",
      email: "budi@prisma.io",
    },
  });
  console.log("✅ User berhasil dibuat:", newUser);

  // Menampilkan semua user yang ada di database
  console.log("\nMenampilkan semua data user...");
  const allUsers = await prisma.user.findMany();
  console.log("👥 Semua user:", allUsers);
}

// 4. Panggil fungsi utama dan tangani error/koneksi
main()
  .catch((e) => {
    console.error("Terjadi error:", e);
    process.exit(1);
  })
  .finally(async () => {
    // Pastikan koneksi ke database ditutup setelah skrip selesai
    await prisma.$disconnect();
    console.log("\n🏁 Eksekusi selesai dan koneksi ditutup.");
  });
```

### Langkah 8: Menjalankan Aplikasi\!

Semua sudah siap\! Sekarang jalankan skrip Anda dari terminal:

```bash
node index.js
```

Anda akan melihat output yang jelas di terminal, menunjukkan proses pembuatan user baru dan kemudian menampilkan semua user yang ada.

---

**Selamat\!** 🎉 Anda telah berhasil melakukan setup lengkap proyek Node.js dengan Prisma dan MySQL. Anda sekarang memiliki fondasi yang kuat untuk mulai membangun aplikasi yang lebih kompleks.
