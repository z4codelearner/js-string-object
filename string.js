/**
 * JavaScript String কী?

👉 String হচ্ছে টেক্সট বা অক্ষরের একটি ধারা (sequence of characters) যা আমরা JavaScript-এ লিখি ' ' (single quotes), " " (double quotes), অথবা ` ` (backticks/template literals) এর ভিতরে।
*/

// Example

const name1 = "Alice"; // Double Quotes
const name2 = 'Bob'; // Single Quotes
const name3 = `Charlie`; // Backticks


// String Declaration (কীভাবে String তৈরি হয়?)
// Single Quotes ব্যবহার করে
 const text1 ='I love JavaScript';

 // Double Quotes ব্যবহার করে
 const text2 = "I love JavaScript";

// Backticks (Template Literals)
// 👉 এটি বিশেষভাবে ব্যবহার হয় multi-line string এবং variable/string interpolation এর জন্য।
const user = "John";
const message = `Hello ${user}, welcome to JavaScript!`;
console.log(message)



/**
 * Immutable মানে কী?

👉 Immutable মানে হলো যা একবার তৈরি হলে আর পরিবর্তন (change) করা যায় না।

অর্থাৎ, কোনো ডেটা immutable হলে তুমি সেটা সরাসরি modify করতে পারবে না। তুমি যদি সেটার ভ্যালু পরিবর্তন করতে চাও, তাহলে আসলে নতুন একটি কপি তৈরি হয় – পুরোনো ডেটা একই রকম থেকে যায়।

*****
JavaScript-এ Immutable কীভাবে কাজ করে?
JavaScript-এ কিছু data type immutable, যেমন:

String
Number
Boolean
null
undefined
Symbol
BigInt
 */

// Example (String Immutable)

const text4 = "Hello";
text4[0] = "M"; // এটি কাজ করবে না, কারণ String immutable
console.log(text4);

// 👉 এখানে text এর প্রথম অক্ষর "H" কে "M" করতে চেয়েছিলাম, কিন্তু হয়নি। কারণ String immutable।



// কিন্তু তুমি যদি নতুন string assign করো, তখন আসলে নতুন string তৈরি হয়:

const text5 = "Hello";
 text5 = "Mello";
 console.log(text5); // Mello

 // এখানে "He
 // ]jjllo" পরিবর্তন হয়নি, বরং "Mello" নামে নতুন একটি string তৈরি হয়েছে।


 // Mutable আর Immutable এর পার্থক্য

 // Exmaple Mutable (পরিবর্তনযোগ্য) → Object, Array

 const arr = [1, 2, 3];
 arr[0] = 4;
 console.log(arr); // [4, 2, 3]

 const obj = { name: "Alice" };
 obj.name = "Bob";
 console.log(obj); // { name: "Bob" }

 //👉 Array হলো mutable। এর ভ্যালু সরাসরি পরিবর্তন করা যায়।



 //Immutable (পরিবর্তন অযোগ্য) → String

 //example
 const text7 = "Hello";
 text7[0] = "M"; // এটি কাজ করবে না, কারণ String immutable
 console.log(text7);

 //👉 এখানে text এর প্রথম অক্ষর "H" কে "M" করতে চেয়েছিলাম, কিন্তু হয়নি। কারণ String immutable।
 // 👉 String হলো immutable। সরাসরি পরিবর্তন করা যায় না।


/**
 * কেন Immutable গুরুত্বপূর্ণ?

* Data নিরাপদ থাকে – ভুল করে ডেটা পরিবর্তন হয়ে যাওয়ার ঝুঁকি কমে।
* Debugging সহজ হয় – ডেটা একবার তৈরি হলে সেটা আর পাল্টায় না।
* Functional Programming এ বেশি ব্যবহার হয়।
 */


