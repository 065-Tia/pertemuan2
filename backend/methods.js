
const BASE_URL = "https://jsonplaceholder.typicode.com";

// 1. GET - Mengambil data
async function getPost() {
    const response = await fetch(`${BASE_URL}/posts/1`);
    const data = await response.json();

    console.log("\n===== GET =====");
    console.log(data);
}

// 2. POST - Menambahkan data
async function createPost() {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "Belajar REST API",
            body: "Praktikum Pertemuan 2",
            userId: 1
        })
    });

    const data = await response.json();

    console.log("\n===== POST =====");
    console.log(data);
}

// 3. PUT - Memperbarui seluruh data
async function updatePost() {
    const response = await fetch(`${BASE_URL}/posts/1`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: 1,
            title: "Judul Baru",
            body: "Isi postingan diperbarui",
            userId: 1
        })
    });

    const data = await response.json();

    console.log("\n===== PUT =====");
    console.log(data);
}

// 4. PATCH - Memperbarui sebagian data
async function patchPost() {
    const response = await fetch(`${BASE_URL}/posts/1`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "Judul Diubah Sebagian"
        })
    });

    const data = await response.json();

    console.log("\n===== PATCH =====");
    console.log(data);
}

// 5. DELETE - Menghapus data
async function deletePost() {
    const response = await fetch(`${BASE_URL}/posts/1`, {
        method: "DELETE"
    });

    console.log("\n===== DELETE =====");
    console.log("Status:", response.status);
}

// Menjalankan semua method
async function main() {
    await getPost();
    await createPost();
    await updatePost();
    await patchPost();
    await deletePost();
}

main().catch(console.error);
