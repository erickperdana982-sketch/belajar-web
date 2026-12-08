const film = [
    { judul: "Laskar Pelangi", tahun: 2008 },
    { judul: "Dilan 1990", tahun: 2018 },
    { judul: "Pengabdi Setan", tahun: 2017 },
    { judul: "Habibie & Ainun", tahun: 2012}
];

const daftarFilm = document.querySelector("#daftar-film");

for (let i = 0; i < film.length; i++) {
    const item = document.createElement("li")
    item.textContent = film[i].judul + " (" + film[i].tahun + ")";
    daftarFilm.appendChild(item);
}