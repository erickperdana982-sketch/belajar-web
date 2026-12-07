const tombol = document.querySelector("#ganti-mode");

tombol.addEventListener("click", function() {
    document.body.classList.toggle("gelap");

if (document.body.classList.contains("gelap")) {
    tombol.textContent = "Mode Terang";
} else {
    tombol.textContent = "Mode Gelap";
}
});