const input = document.querySelector("#input-tugas");
const tombolTambah = document.querySelector("#tombol-tambah");
const daftar = document.querySelector("#daftar-tugas");
const info = document.querySelector("#info");

let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

function simpan() {
    localStorage.setItem("tugas", JSON.stringify(tugas));
}

function tampilkan() {
    daftar.innerHTML = "";

    for (let i = 0; i < tugas.length; i++) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = tugas[i].teks;

        if (tugas[i].selesai) {
            li.classList.add("selesai");
        }

        span.addEventListener("click", function () {
            tugas[i].selesai = !tugas[i].selesai;
            simpan();
            tampilkan();
        });

        li.appendChild(span);

        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.addEventListener("click", function () {
            tugas.splice(i, 1);
            simpan();
            tampilkan();
        });
        li.appendChild(tombolHapus);

        daftar.appendChild(li);

    }

    info.textContent = "Jumlah tugas: " + tugas.length;

}

tombolTambah.addEventListener("click", function () {
    const teks = input.value.trim();

    if (teks === "") {
        return;
    }

    tugas.push({ teks: teks, selesai: false });
    input.value = "";
    simpan();
    tampilkan();
});

tampilkan();

