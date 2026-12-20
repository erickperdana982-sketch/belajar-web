const form = document.querySelector("#form-cari");
const input = document.querySelector("#input-kota");
const status = document.querySelector("#status");
const hasil = document.querySelector("#hasil");
const namaKota = document.querySelector("#nama-kota");
const suhu = document.querySelector("#suhu");
const kondisi = document.querySelector("#kondisi");
const angin = document.querySelector("#angin");

const kodeCuaca = {
    0: "Cerah",
    1: "Cerah berawan",
    2: "Berawan sebagian",
    3: "Mendung",
    45: "Berkabut",
    48: "Berkabut",
    51: "Gerimis",
    61: "Hujan ringan",
    63: "Hujan sedang",
    65: "Hujan lebat",
    80: "Hujan lokal",
    95: "Badai Petir"
};

async function cariCuaca(kota) {
    status.textContent = "Memuat..."
    hasil.hidden = true;

    try {
        const resGeo = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
                encodeURIComponent(kota) + "&count=1"
        );
        if (!resGeo.ok) {
            throw new Error("Status " + resGeo.status);
        }
        const dataGeo = await resGeo.json();

        if (!dataGeo.results) {
            status.textContent = "Kota tidak ditemukan.";
            return;
        }

        const lokasi = dataGeo.results[0];

        const resCuaca = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=" + lokasi.latitude +
            "&longitude=" + lokasi.longitude +
            "&current=temperature_2m,wind_speed_10m,weather_code"
        );
        if (!resCuaca.ok) {
            throw new Error("Status " + resCuaca.status);
        }
        const dataCuaca = await resCuaca.json();
        const sekarang = dataCuaca.current;

        namaKota.textContent =lokasi.name + ", " + lokasi.country;
        suhu.textContent = sekarang.temperature_2m;
        angin.textContent = sekarang.wind_speed_10m;
        kondisi.textContent = kodeCuaca[sekarang.weather_code] || "Tidak diketahui";

        status.textContent = "";
        hasil.hidden = false;
    }   catch (error) {
        status.textContent = "Gagal memuat data cuaca. Periksa koneksi internetmu.";
    }

}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const kota = input.value.trim();

    if (kota === "") {
        status.textContent = "Tulis nama kota dulu.";
        return;
    }

    cariCuaca(kota);
});