# TUGAS PENDAHULUAN PERTEMUAN 2
## Pengenalan REST API dan JSONPlaceholder

### 1. Perbandingan Struktur Data `/posts/1` dan `/users/1`

Endpoint `/posts/1` digunakan untuk mengambil satu data postingan, sedangkan `/users/1` digunakan untuk mengambil satu data pengguna.

Data `/posts/1` memiliki atribut seperti `userId`, `id`, `title`, dan `body`.

Sementara itu, data `/users/1` memiliki atribut seperti `id`, `name`, `username`, `email`, `address`, `phone`, `website`, dan `company`.

### 2. Struktur Tabel dan Relasi `/posts` dan `/users`

Dalam konsep database, endpoint `/posts` dan `/users` dapat digambarkan sebagai dua tabel yang saling berhubungan.

Tabel users memiliki kolom `id` sebagai primary key. Tabel posts memiliki kolom `id` sebagai primary key dan `userId` sebagai foreign key yang menghubungkan postingan dengan pengguna.

Relasi antara kedua tabel tersebut adalah one-to-many, yaitu satu pengguna dapat memiliki banyak postingan.

### 3. Hubungan URL, HTTP Method, dan Data

URL digunakan untuk menentukan alamat sumber daya yang akan diakses. HTTP Method menentukan tindakan yang dilakukan terhadap sumber daya tersebut.

Data merupakan informasi yang dikirim atau diterima melalui proses komunikasi antara client dan server.

Ketiganya saling berhubungan dalam proses komunikasi menggunakan REST API.

### 4. Perbedaan `/posts/1` dan `/posts?userId=1`

`/posts/1` digunakan untuk mengambil satu postingan berdasarkan ID postingan.

Sedangkan `/posts?userId=1` digunakan untuk mengambil seluruh postingan yang dimiliki oleh pengguna dengan ID 1.

Perbedaannya terletak pada penggunaan path parameter dan query parameter.

### 5. Perbandingan HTTP Method GET, POST, PUT, PATCH, dan DELETE

- GET: Mengambil atau membaca data dari server.
- POST: Mengirim atau menambahkan data baru ke server.
- PUT: Memperbarui seluruh data atau representasi sumber daya.
- PATCH: Memperbarui sebagian data.
- DELETE: Menghapus data dari server.

Kelima HTTP Method tersebut memiliki fungsi berbeda dalam proses pengelolaan data melalui REST API.

---

**Kesimpulan**

REST API memungkinkan komunikasi antara client dan server melalui HTTP Method dan URL. JSONPlaceholder dapat digunakan sebagai layanan API untuk mempelajari proses pengambilan, penambahan, pembaruan, dan penghapusan data.