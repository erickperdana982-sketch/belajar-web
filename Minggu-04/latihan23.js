// kuadrat dengan map
const angka = [1, 2, 3, 4, 5, 6, 7];
const kuadrat = angka.map((x) => x * x);
console.log(kuadrat);

//ambil yang genap
const campur = [12, 67, 54, 73, 53, 90];
const genap= campur.filter((n) => n % 2 === 0);
console.log(genap);

//film setelah 2010, ambil judulnya saja
const film = [
    { judul: "Laskar Pelangi", tahun: 2008 },
    { judul: "Dilan 1990", tahun: 2018 },
    { judul: "Pengabdi Setan", tahun: 2017 },
    { judul: "Habibie & Ainun", tahun: 2012}
];

const judulBaru = film
    .filter((f) => f.tahun > 2010)
    .map((f) => f.judul);

console.log(judulBaru);