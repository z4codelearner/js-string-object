/**
 * String সরাসরি reverse করার method নেই

👉 JavaScript এ সরাসরি "reverse()" নামে কোনো string method নেই।
কিন্তু আমরা Array method ব্যবহার করে String কে reverse করতে পারি।
 */

// Step by Step String Reverse

//পদ্ধতি ১: split() → reverse() → join()

const text = 'Banladesh';
// 1. split() ব্যবহার করে string কে array তে রূপান্তর করা
const arr = text.split('');
// 2. reverse() ব্যবহার করে array কে উল্টো করা
const reversedArr = arr.reverse();
// 3. join() ব্যবহার করে array কে আবার string এ রূপান্তর করা


const reversedText = reversedArr.join('');
console.log(`rev1`,reversedText); // "hsalednaB"


// পদ্ধতি 2
let reversedText2 = '';

for (const letter of text) {
  reversedText2 = letter + reversedText2; // প্রতিটি অক্ষরকে সামনে যোগ করা হচ্ছে
}
console.log('rev2',reversedText2); // "hsalednaB"

// পদ্ধতি 3: for লুপ ব্যবহার করে
let reversedText3 = '';

for (let i = 0; i < text.length; i++) {
  reversedText3 = text.charAt(i) + reversedText3;
}
console.log("rev3",reversedText3); // "hsalednaB"
