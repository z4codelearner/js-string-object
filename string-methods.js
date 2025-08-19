/**
 * String Methods (সবচেয়ে বেশি ব্যবহার হয়)

JavaScript এ String নিয়ে কাজ করার জন্য অনেক methods (function) আছে। নিচে কিছু গুরুত্বপূর্ণ দেওয়া হলো 👇
 */

// 1. toUpperCase() → সব অক্ষরকে বড় হাতের করে।
const text1 = "hello world";
const result1 = text1.toUpperCase(); // (toUpperCase() ব্যবহার করে string এর সব অক্ষরকে বড় হাতের করা হয়েছে)
console.log(result1); // "HELLO WORLD"

// 2. toLowerCase() → সব অক্ষরকে ছোট হাতের করে।
const text2 = "HELLO WORLD";
const result2 = text2.toLowerCase(); // (toLowerCase() ব্যবহার করে string এর সব অক্ষরকে ছোট হাতের করা হয়েছে)
console.log(result2); // "hello world"

// 3. trim() → সামনে-পেছনের ফাঁকা জায়গা (spaces) কেটে দেয়।
const text3 = "   Hello World   ";
const result3 = text3.trim(); // (trim() ব্যবহার করে string এর সামনে-পেছনের ফাঁকা জায়গা কেটে ফেলা হয়েছে)
console.log(result3); // "Hello World"

// 4. split() → String কে array তে ভাগ করে।
const text4 = "apple,banana,orange";
const result4 = text4.split(","); // (split() ব্যবহার করে string কে array তে ভাগ করা হয়েছে)
console.log(result4); // ["apple", "banana", "orange"]

// 5. replace() → String এর মধ্যে একটি অংশ পরিবর্তন করে।
const text5 = "Hello World";
const result5 = text5.replace("World", "JavaScript"); // (replace() ব্যবহার করে string এর একটি অংশ পরিবর্তন করা হয়েছে)
console.log(result5); // "Hello JavaScript"

// 6. join() → Array কে String এ রূপান্তর করে।
const arr = ["apple", "banana", "orange"];
const result6 = arr.join(", "); // (join() ব্যবহার করে array কে string এ রূপান্তর করা হয়েছে)
console.log(result6); // "apple, banana, orange"

// 7. includes() → String এর মধ্যে একটি substring আছে কিনা তা পরীক্ষা করে।
const text7 = "Hello World";
const result7 = text7.includes("World"); // (includes() ব্যবহার করে string এর মধ্যে "World" substring আছে কিনা তা পরীক্ষা করা হয়েছে)
console.log(result7); // true

// 8. indexOf() → String এর মধ্যে একটি substring এর অবস্থান খুঁজে বের করে।
const text8 = "Hello World";
const result8 = text8.indexOf("World"); // (indexOf() ব্যবহার করে string এর মধ্যে "World" substring এর অবস্থান খুঁজে বের করা হয়েছে)
console.log(result8); // 6

// 9. lastIndexOf() → String এর মধ্যে একটি substring এর শেষ অবস্থান খুঁজে বের করে।
const text9 = "Hello World, Hello Universe";
const result9 = text9.lastIndexOf("Hello"); // (lastIndexOf() ব্যবহার করে string এর মধ্যে "Hello" substring এর শেষ অবস্থান খুঁজে বের করা হয়েছে)
console.log(result9); // 13

// 10. slice() → String এর একটি অংশ কেটে বের করে।
const text10 = "Hello World";
const result10 = text10.slice(0, 5); // (slice() ব্যবহার করে string এর প্রথম 5 অক্ষর কেটে বের করা হয়েছে)
console.log(result10); // "Hello"

// 11. concat() → দুইটি বা তার বেশি string কে একত্রিত করে।
const text11_1 = "Hello";
const text11_2 = "World";
const result11 = text11_1.concat(" ", text11_2); // (concat() ব্যবহার করে দুইটি string কে একত্রিত করা হয়েছে)
console.log(result11); // "Hello World"

// 12. charAt() → String এর নির্দিষ্ট অবস্থানের অক্ষর ফেরত দেয়।
const text12 = "Hello World";
const result12 = text12.charAt(0); // (charAt() ব্যবহার করে string এর প্রথম অক্ষর ফেরত দেওয়া হয়েছে)
console.log(result12); // "H"

// 13. substring() → String এর একটি অংশ ফেরত দেয়। (কিন্তু negative index নেয় না)।
const text13 = "Hello World";
const result13 = text13.substring(0, 5); // (substring() ব্যবহার করে string এর প্রথম 5 অক্ষর ফেরত দেওয়া হয়েছে)
console.log(result13); // "Hello"