
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Fungsi mengambil data posts
async function getPosts() {
    try {
        const response = await fetch(`${BASE_URL}/posts`);

        if (!response.ok) {
            throw new Error("Gagal mengambil data posts");
        }

        const data = await response.json();

        console.log("===== DATA POSTS =====");
        console.log(data.slice(0, 5));

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Fungsi mengambil data users
async function getUsers() {
    try {
        const response = await fetch(`${BASE_URL}/users`);

        if (!response.ok) {
            throw new Error("Gagal mengambil data users");
        }

        const data = await response.json();

        console.log("===== DATA USERS =====");
        console.log(data);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Menjalankan kedua fungsi
async function main() {
    await getPosts();
    await getUsers();
}

main();
