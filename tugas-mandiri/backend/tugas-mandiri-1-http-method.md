# TUGAS MANDIRI 1 — MENGENAL HTTP METHOD DAN ENDPOINT

## 1. Tujuan
Memahami hubungan antara HTTP Method, endpoint, parameter, request, dan response melalui pengujian API lokal.

## 2. Base URL
`http://localhost:4000`

## 3. Hasil Pengujian

| No. | Method | Endpoint | Data yang Dikirim | Status | Hasil |
|---|---|---|---|---|---|
| 1 | GET | /get | Query parameter | (isi hasil aktual) | (isi hasil aktual) |
| 2 | POST | /post | JSON/body | (isi hasil aktual) | (isi hasil aktual) |
| 3 | PUT | /put | JSON/body | (isi hasil aktual) | (isi hasil aktual) |
| 4 | PATCH | /patch | JSON/body | (isi hasil aktual) | (isi hasil aktual) |
| 5 | DELETE | /delete | Tidak ada | (isi hasil aktual) | (isi hasil aktual) |

## 4. Penjelasan Setiap HTTP Method

### A. GET
GET digunakan untuk mengambil atau membaca data dari server. Pada pengujian ini, GET menggunakan query parameter untuk mengirim informasi melalui URL.

### B. POST
POST digunakan untuk mengirimkan data baru kepada server melalui request body.

### C. PUT
PUT digunakan untuk mengganti atau memperbarui representasi data pada server.

### D. PATCH
PATCH digunakan untuk memperbarui sebagian data pada server.

### E. DELETE
DELETE digunakan untuk meminta penghapusan resource pada server.

## 5. Kesimpulan

HTTP Method memiliki fungsi yang berbeda dalam komunikasi antara client dan server. Setiap method menentukan jenis operasi yang diminta terhadap endpoint API. Melalui praktikum ini, saya memahami penggunaan GET, POST, PUT, PATCH, dan DELETE serta hubungan antara request dan response.