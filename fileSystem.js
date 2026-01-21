const fs = require('fs');

// 1. Yangi fayl yaratish va yozish
fs.writeFileSync('hello.txt', 'Salom, dunyo!');
console.log('Fayl yaratildi va yozildi');

// 2. Fayldan o‘qish
const data = fs.readFileSync('hello.txt', 'utf-8');
console.log('Fayldan oqilgan matn:', data);
const fs = require('fs');

// 1. Yangi fayl yaratish va yozish
fs.writeFileSync('hello.txt', 'Salom, dunyo!');
console.log('Fayl yaratildi va yozildi');

// 2. Fayldan o‘qish
const data = fs.readFileSync('hello.txt', 'utf-8');
console.log('Fayldan oqilgan matn:', data);
