const daftar = document.querySelector("#daftar");
const status = document.querySelector("#status");
const cari = document.querySelector("#cari");
const cobaLagi = document.querySelector("#coba-lagi");

let semuaData = [];

async function ambilData() {
    status.textContent = "Memuat...";
    cobaLagi.hidden = true;
    daftar.innerHTML = "";
    
    try {
        const respons = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!respons.ok) {
            throw new Error("Status " + respons.status);
        }

        const data = await respons.json();
        status.textContent = "";
        semuaData = data;
        tampilkan(semuaData);
    }   catch (error) {
        status.textContent = "Gagal memuat data. Periksa koneksi internetu.";
        cobaLagi.hidden = false;
    }
}

function tampilkan(data) {
    daftar.innerHTML = "";

    if (data.length === 0) {
        status.textContent = "Tidak ada hasil.";
        return;
    }

    for (let i = 0; i < data.length; i++) {
        const kartu = document.createElement("div");
        kartu.className = "kartu";

        const nama = document.createElement("h3");
        nama.textContent = data[i].name;

        const email = document.createElement("p");
        email.textContent = data[i].email;

        const kota = document.createElement("p");
        kota.textContent = "kota: " + data[i].address.city;

        const perusahaan = document.createElement("p");
        perusahaan.textContent = "Perusahaan: " + data[i].company.name;

        kartu.appendChild(nama);
        kartu.appendChild(email);
        kartu.appendChild(kota);
        kartu.appendChild(perusahaan);
        daftar.appendChild(kartu);
    }

    status.textContent = "Menampilkan " + data.length + " pengguna";
}

cari.addEventListener("input", function () {
    const kata = cari.value.toLowerCase();

    const hasil = semuaData.filter((u) =>
        u.name.toLowerCase().includes(kata)
    );

    tampilkan(hasil);
});

cobaLagi.addEventListener("click", ambilData);

ambilData();