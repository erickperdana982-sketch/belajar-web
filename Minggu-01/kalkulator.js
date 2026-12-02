function tambah(a, b) {
    return a + b;
}

function kurang(a, b) {
    return a - b;
}

function kali(a, b) {
    return a * b;
}

function bagi(a, b) {
    if ( b === 0){
    return "Tidak bisa dibagi dengan nol"
}   else {
    return a / b;
    }
}

console.log(tambah(15, 20));
console.log(kurang(30, 15));
console.log(kali(50, 2));
console.log(bagi(60, 4));