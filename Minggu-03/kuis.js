const pilihan1 = document.querySelector("#pilihan1");
const pilihan2 = document.querySelector("#pilihan2");
const pilihan3 = document.querySelector("#pilihan3");
const hasil = document.querySelector("#hasil");

pilihan1.addEventListener("click", function() {
    hasil.textContent = "Benar!";
});

pilihan2.addEventListener("click", function() {
    hasil.textContent = "Salah, coba lagi.";
});

pilihan3.addEventListener("click", function() {
    hasil.textContent = "Salah, coba lagi.";
});