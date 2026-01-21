const fs = require('fs');

// 1. 10 ta tasodifiy son yaratish
const numbers = [];
for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100));
}

console.log('Tasodifiy sonlar:', numbers);

// 2. Bufferga o‘tkazish
const buffer = Buffer.from(numbers);

// 3. Bufferni faylga yozish
fs.writeFileSync('numbers.bin', buffer);
console.log('Buffer faylga yozildi');

// 4. Fayldan buffer o‘qish
const readBuffer = fs.readFileSync('numbers.bin');

// 5. Buffer → matn korinishida chiqarish
console.log('Oqilgan buffer:', readBuffer);
console.log('Matn korinishida:', readBuffer.toString());
