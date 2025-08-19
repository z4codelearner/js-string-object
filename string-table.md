JavaScript String Methods (বাংলায় টেবিল আকারে)
মেথড (Method)	কাজ (Description)	উদাহরণ (Example)	আউটপুট (Output)
length	String এ মোট কয়টা character আছে দেখায়	"Bangladesh".length	10
toUpperCase()	সব অক্ষরকে বড় হাতের করে	"hello".toUpperCase()	"HELLO"
toLowerCase()	সব অক্ষরকে ছোট হাতের করে	"HELLO".toLowerCase()	"hello"
trim()	সামনে-পেছনের ফাঁকা জায়গা (space) কেটে দেয়	" Hi JS ".trim()	"Hi JS"
slice(start, end)	String থেকে নির্দিষ্ট অংশ কেটে আনে	"Bangladesh".slice(0, 6)	"Bangla"
substring(start, end)	slice এর মতো কাজ করে কিন্তু negative index নেয় না	"Bangladesh".substring(0, 6)	"Bangla"
replace(old, new)	পুরানো শব্দ/অক্ষরকে নতুন দিয়ে বদলায়	"I love Java".replace("Java","JS")	"I love JS"
replaceAll(old, new)	সব জায়গায় পুরানো শব্দ/অক্ষর বদলায়	"a-b-a-b".replaceAll("a","x")	"x-b-x-b"
concat()	দুটি বা একাধিক String জোড়া লাগায়	"Hello".concat(" ","World")	"Hello World"
includes(word)	String এ নির্দিষ্ট শব্দ আছে কিনা তা চেক করে	"Bangladesh is nice".includes("nice")	true
indexOf(word)	String এ প্রথমবার কোনো শব্দ/অক্ষর কোথায় আছে তা খুঁজে বের করে	"Bangladesh".indexOf("a")	1
lastIndexOf(word)	String এ শেষবার কোনো শব্দ/অক্ষর কোথায় আছে তা খুঁজে বের করে	"Bangladesh".lastIndexOf("a")	7
startsWith(word)	String নির্দিষ্ট শব্দ দিয়ে শুরু হয়েছে কিনা	"JavaScript".startsWith("Java")	true
endsWith(word)	String নির্দিষ্ট শব্দ দিয়ে শেষ হয়েছে কিনা	"JavaScript".endsWith("Script")	true
charAt(index)	নির্দিষ্ট অবস্থানের অক্ষর দেয়	"JavaScript".charAt(4)	"S"
charCodeAt(index)	নির্দিষ্ট অক্ষরের Unicode মান দেয়	"ABC".charCodeAt(0)	65
split(separator)	String কে Array তে ভাগ করে	"a,b,c".split(",")	["a","b","c"]
repeat(n)	String কে n বার রিপিট করে	"Hi ".repeat(3)	"Hi Hi Hi "
padStart(length, char)	String এর শুরুতে নির্দিষ্ট char বসিয়ে মোট দৈর্ঘ্য তৈরি করে	"5".padStart(3,"0")	"005"
padEnd(length, char)	String এর শেষে নির্দিষ্ট char বসিয়ে মোট দৈর্ঘ্য তৈরি করে	"5".padEnd(3,"0")	"500"


তুমি কি চাও আমি প্রতিটি String Method বাংলায় টেবিল আকারে উদাহরণসহ সাজিয়ে দিই, যাতে পড়তে আরও সহজ হয়?












JavaScript Object এর কাজগুলো (বাংলায় টেবিল আকারে)


কাজ (Operation)	কোড (Code Example)	আউটপুট (Output)
Object তৈরি করা	let person = {name: "Rahim", age: 25};	{name: "Rahim", age: 25}
Property Access (Dot Notation)	person.name	"Rahim"
Property Access (Bracket Notation)	person["age"]	25
নতুন Property যোগ করা (Add)	person.city = "Dhaka";	{name: "Rahim", age: 25, city: "Dhaka"}
Property আপডেট করা (Update)	person.age = 30;	{name: "Rahim", age: 30}
Property মুছে ফেলা (Delete)	delete person.age;	{name: "Rahim"}
Check Property আছে কিনা	"name" in person	true
সব Property Keys পাওয়া	Object.keys(person)	["name","city"]
সব Property Values পাওয়া	Object.values(person)	["Rahim","Dhaka"]
সব Key-Value Pair পাওয়া	Object.entries(person)	[["name","Rahim"],["city","Dhaka"]]
Loop দিয়ে Access করা	for(let key in person){ console.log(key, person[key]); }	name Rahim
city Dhaka

✅ সংক্ষেপে:

Dot (.) এবং Bracket ([]) দিয়ে property access করা যায়।

delete দিয়ে property remove করা যায়।

Object.keys(), Object.values(), Object.entries() দিয়ে ডেটা সংগ্রহ করা যায়।