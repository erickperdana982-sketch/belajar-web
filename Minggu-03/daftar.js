const daftar = document.querySelector("#daftar");
const input = document.querySelector("#input-item");
const tombol = document.querySelector("#tombol-tambah");

tombol.addEventListener("click", function() {
    const teks = input.value.trim();

    if (teks === "") {
        return;
    }

const itemBaru = document.createElement("li");
itemBaru.textContent = teks;
daftar.appendChild(itemBaru);

input.value = "";
});