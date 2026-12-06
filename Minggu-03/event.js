const tombol = document.querySelector("#tombol")
const judul = document.querySelector("#judul")
const tombolKurang = document.querySelector("#kurang")

let jumlah = 0;

tombol.addEventListener("click", function () {
    jumlah = jumlah + 1;
    judul.textContent = "Jumlah klik: " + jumlah;
});

tombolKurang.addEventListener("click", function () {
    jumlah = jumlah - 1;
    judul.textContent = "Jumlah klik: " + jumlah;
});