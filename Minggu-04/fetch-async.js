const tombol = document.querySelector("#ambil");
const hasil = document.querySelector("#hasil");

async function ambilSatu() {
    hasil.textContent = "Memuat..."


    try {
        const respons = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data = await respons.json();

        hasil.textContent =
            data.name + " (" + data.email + "), " +
            data.phone + ", " + data.company.name;
        }   catch (error) {
            hasil.textContent = "Gagal memuat data.";
    }
}

tombol.addEventListener("click", ambilSatu);


const tombolSemua = document.querySelector("#ambil-semua");
const daftar = document.querySelector("#daftar");

async function ambilSemua() {
    daftar.innerHTML = "";

    try {
        const respons = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await respons.json();

        for (let i = 0; i < data.length; i++) {
            const li = document.createElement("li");
            li.textContent = data[i].name;
            daftar.appendChild(li);
        }
    } catch (error) {
        daftar.textContent = "Gagal memuat daftar.";
    }
}

tombolSemua.addEventListener("click", ambilSemua);