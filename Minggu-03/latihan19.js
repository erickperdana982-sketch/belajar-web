const hobi = ["berenang", "berlari", "bersepeda"];

console.log(hobi[1]);
console.log(hobi);

hobi.push("memasak");
console.log(hobi);

for (let i = 0; i < hobi.length; i++) {
    console.log(hobi[i]);
}

const saya = {
    nama: "Erick Perdana",
    kampus: "Universitas Muhammadiyah Sumatera Utara",
    semester: 5

};

console.log("Saya " + saya.nama + ", Kuliah di " + saya.kampus + ", semester " + saya.semester);

const film = [
    { judul: "Laskar Pelangi", tahun: 2008 },
    { judul: "Dilan 1990", tahun: 2018 },
    { judul: "Pengabdi Setan", tahun: 2017 }
];

for (let i = 0; i < film.length; i++) {
    console.log(film[i].judul);
}

const angka = [4, 9, 12, 7];
let total = 0;

for (let i = 0; i < angka.length; i++) {
    total = total + angka[i];

    console.log(total);
}