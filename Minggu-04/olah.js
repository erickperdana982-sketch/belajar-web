//map
const angka = [1, 2, 3, 4, 5];
const dikali2 = angka.map((x) => x * 2);

console.log(dikali2);
console.log(angka);


//filter
const film = [
    { judul: "Laskar Pelangi", tahun: 2008 },
    { judul: "Dilan 1990", tahun: 2018 }
];

const judul = film.map((f) => f.judul);
console.log(judul);


//filter
const nilai = [45, 80, 60, 90, 30];
const lulus = nilai.filter((n) => n >= 60);

console.log(lulus);

//filter
const tugas = [
    { teks: "Belajar", selesai: true },
    { teks: "Push GitHub", selesai: false },
    { teks: "Istirahat", selesai: false }
];

const belum = tugas.filter((t) => t.selesai === false);
console.log(belum.length);


//kombinasi
const harga = [10000, 25000, 5000, 40000];

const murahDiskon = harga
    .filter((h) => h < 30000)
    .map((h) => h * 0.9);

console.log(murahDiskon);