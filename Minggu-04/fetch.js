const tombol = document.querySelector("#ambil");
const hasil= document.querySelector("#hasil");

tombol.addEventListener("click", function () {
    hasil.textContent = "Memuat...";

    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((respons) => respons.json())
        .then((data) => {
            console.log(data);              //latihan 1: lihat object di console
            hasil.textContent = 
                data.name + " (" + data.email + "), " +
                data.phone + ", " + data.company.name;      //latihan 2
    });
});

//latihan 3: semua nama sebagai daftar <li>
const tombolSemua = document.querySelector("#ambil-semua");
const daftar = document.querySelector("#daftar");

tombolSemua.addEventListener("click", function () {
    daftar.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then((respons) => respons.json())
        .then((data) => {
            for (let i = 0; i < data.length; i++) {
                const li = document.createElement("li");
                li.textContent = data[i].name;
                daftar.appendChild(li);
            }
        });
});