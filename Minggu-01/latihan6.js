function cekPrima(angka) {
    if (angka < 2) {
        console.log(angka + "bukan prima");
        return;
    }

    let prima = true;

    for (let i = 2; i < angka; i++) {
        if (angka % i === 0) {
            prima = false;
        }
    }

    if (prima) {
        console.log(angka + " adalah prima");
    } else {
        console.log(angka + " bukan prima");
    }
}

cekPrima(5);
cekPrima(6);
cekPrima(9);
cekPrima(3);