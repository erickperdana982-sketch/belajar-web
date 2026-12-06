// ganti warna latar
const tombolWarna = document.querySelector("#warna");

tombolWarna.addEventListener("click", function () {
    document.body.style.backgroundColor = "lightblue";
})

//counter
const hitung = document.querySelector("#hitung");
const tombolTambah = document.querySelector("#tambah");
const tombolKurang = document.querySelector("#kurang");
const tombolReset = document.querySelector("#reset");

let jumlah = 0;

tombolTambah.addEventListener("click", function () {
    jumlah = jumlah + 1;
    hitung.textContent = jumlah;
});

tombolKurang.addEventListener("click", function () {
    jumlah = jumlah - 1;
    hitung.textContent = jumlah;
});

tombolReset.addEventListener("click", function() {
    jumlah = 0;
    hitung.textContent = jumlah;
});

//input nama dengan if
const inputNama = document.querySelector("#nama");
const tombolSapa = document.querySelector("#sapa");
const hasil = document.querySelector("#hasil");

tombolSapa.addEventListener("click", function() {
    const nama = inputNama.value;

    if (nama === "") {
        hasil.textContent = "Nama belum diisi";
    } else {
        hasil.textContent = "Halo, " + nama + "!";
    }
});