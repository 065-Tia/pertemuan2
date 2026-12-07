# Dokumentasi Praktikum REST API

## 1. Pengertian JSONPlaceholder

JSONPlaceholder merupakan layanan REST API gratis yang digunakan untuk pembelajaran dan pengujian API.

Website: https://jsonplaceholder.typicode.com

## 2. Endpoint yang Digunakan

| Endpoint | Fungsi |
|---|---|
| `/posts` | Mengambil seluruh data postingan |
| `/posts/1` | Mengambil postingan berdasarkan ID |
| `/posts?userId=1` | Mengambil postingan berdasarkan ID pengguna |
| `/users` | Mengambil seluruh data pengguna |
| `/users/1` | Mengambil pengguna berdasarkan ID |

## 3. Proses Pengambilan Data

Pengambilan data dilakukan menggunakan JavaScript dengan fungsi `fetch()` dan HTTP Method GET.

Contoh kode:

```javascript
const response = await fetch(
  "https://jsonplaceholder.typicode.com/posts"
);

const data = await response.json();

console.log(data);
```

## 4. Hasil Praktikum

Program berhasil mengambil data dari endpoint `/posts` dan `/users`.

Data yang diperoleh berupa JSON dan ditampilkan melalui terminal Visual Studio Code.

## 5. Kesimpulan

Praktikum ini memberikan pemahaman mengenai penggunaan REST API, pengambilan data menggunakan fetch(), serta cara membaca respons JSON dari server.