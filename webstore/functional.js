//const numbers = [1, 2, 3, 4];

//const hasilMap = numbers.map(function (n) {
//    return n * 2;
//});
//console.log("Map:", hasilMap); // Output: [2, 4, 6, 8]

//const numbers = [1, 2, 3, 4];
//const hasilFilter = numbers.filter(function (n) {
//    return n % 2 === 0;
//});
//console.log("Filter:", hasilFilter); // Output: [2, 4]

//const numbers = [1, 2, 3, 4];
//const hasilReduce = numbers.reduce(function (acc, n) {
//    return acc + n;
//}, 0);
//console.log("Reduce:", hasilReduce); // Output: 10

const tambah = (a, b) => a + b;
console.log("Pure:", tambah(3, 5)); // Output: 7

let nilai = 0;
function tambahGlobal(x) {
    nilai += x;
    return nilai;
}

console.log("Non-Pure:", tambahGlobal(5)); // Output: 5
console.log("Non-Pure:", tambahGlobal(5)); // Output: 10

