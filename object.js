/**
 * Object কী?

👉 JavaScript-এ Object হলো এমন এক ধরনের data structure (ডেটা রাখার পদ্ধতি) যেখানে তথ্যকে key-value pair আকারে সংরক্ষণ করা হয়।
মানে, Object = property এর সেট, যেখানে প্রতিটি property = key (নাম) + value (মান)
 */
// Object এর সাধারণ উদাহরণ

let person = {
  name: "Rahim",   // key: value
  age: 25,
  country: "Bangladesh"
};

/**
 * এখানে person নামে একটি object আছে।

name হলো key/property → value হলো "Rahim"

age হলো key/property → value হলো 25

country হলো key/property → value হলো "Bangladesh"
 */

// 1. Dot notation
console.log(person.name);   // Rahim
console.log(person["age"]); // 25

// 2. Bracket notation
console.log(person["country"]); // Output: Bangladesh

// Object এর বৈশিষ্ট্য
// 1. Key-value pair: Object এর মধ্যে তথ্যগুলো key-value pair আকারে থাকে।

    //key (property name) সবসময় string (অথবা symbol) হয়। 
    // value হতে পারে যেকোনো ডেটা (string, number, array, function, object)।


    // 2. Dynamic: Object এর key এবং value পরিবর্তন করা যায়।
    // example 
    person.profession = "Engineer";
    console.log(person.profession); // Engineer


    // 3. Mutable: Object এর মধ্যে তথ্যগুলো পরিবর্তন করা যায়।
    person.age = 30;  
    console.log(person.age); // 30

    // 4. Nested Object (Object এর ভিতরে Object)
    let student = {
    name: "Hasan",
    marks: {
        math: 90,
        english: 85
    }
    };

    console.log(student.marks.math); // 90


    // 5. Object Methods

// Object এর ভেতরে function থাকলে সেটাকে method বলে।
let person = {
  name: "Rahim",
  age: 25,
  greet: function() {
    return `Hello, my name is ${this.name}`;
  }
};

console.log(person.greet()); // Hello, my name is Rahim


/**
 * ✅ সংক্ষেপে:

* Object হলো key-value pair আকারে ডেটা রাখার structure।
* Key সবসময় string (অথবা symbol) হয়।
* Value যেকোনো data type হতে পারে।
* Dot (.) বা Bracket ([]) ব্যবহার করে value access করা যায়।
* Object mutable ও dynamic।

*/



    // Object তৈরি করার উপায় //
//1. Object Literal
let car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2024
};


//2. new Object() কনস্ট্রাক্টর
let car1 = new Object();
car1.brand1 = "Honda";
car1.model1 = "Civic";
car1.year1 = 2022;


// 3. Function Constructor

function Person(name, age) {
  this.name = name;
  this.age = age;
}

let user1 = new Person("Karim", 22);
console.log(user1.name); // Karim



