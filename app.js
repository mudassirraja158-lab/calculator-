
//  always start alphabate , _ , $

// var name = "noman"

// console.log(name)


// var yourFullName = "Muhammad Noman" // camel case
// var your_Full_Name = "Noman"         // snake case


// var num1 = 10
// var num2 = 20

// var result = num1 + num2

// alert(result)


// legal and illegal var

// var full-name = "noman"
// var alert = "noman"

// // Legal

// var fullName = "Muhammad Noman"
// var full_Name = "Noman"


// var number = 12

// alert(number)

// number = 15

// alert(number)


// var num = 130
// alert(num)


// alert()

// var age = 15

// alert("I am " + age + " year old")


// console.log(window.alert());


document.write("<h1>" + "Muhammad Noman" + "</h1>")

document.write("<p>" + "This is web development class" + "</p>")

document.write("<button>" + "Click" + "</button>")



// Mathematics Expression (unfaimilier Operator)

// postIncrement === num++
// preIncremnet === ++num

// postDecrement === num--
// preDecrement === --num


// var num = 5

// alert(num--) // 4
// alert(++num) // 5


// var a = 2
// var b = 3

// var result = a++ + b-- - ++a


// prompt

// var firstName = prompt("Enter your First Name")
// var lastName = prompt("Enter your Last Name")

// var fullName = firstName + " " + lastName

// alert(fullName)

// var num1 = +prompt("Enter your first number")
// var num2 = +prompt("Enter your second number")

// console.log(num1 + num2)

// var eng = +prompt("Enter your eng number")
// var urdu = +prompt("Enter your urdu number")
// var math = +prompt("Enter your math number")
// var pst = +prompt("Enter your pst number")
// var bio = +prompt("Enter your bio number")
// var phy = +prompt("Enter your phy number")


// var total = eng + urdu + math + pst + bio + phy

// var percentage = (total / 600) * 100

// alert("Your percentage is: " + percentage)


// if Condition

// if (true) { // block of code
//     console.log("hello world");
// }

// console.log("karachi");


// Comparision Operator (== , === , !== , > , >= , < , <=) 7


// var city = prompt("Enter your city");

// if (city === 'karachi') {
//     console.log('barish ho rahi hai');
// } else {
//     console.log("barish nhi ho rahi hai");
// }

// 123 !== 1234
// true
// 2 > 1
// true
// 5 < 10
// true
// 5 >= 5
// true


// var age = +prompt("Enter your age");

// if (age > 20) {
//     console.log("You are eligible");
// } else if (age > 15) {
//     console.log("You are eligible age 15 above");
// }
// else {
//     console.log("You are not eligible");
// }



// Testing set of condition (|| OR and && AND Operator)

// var age = prompt('Enter your age')
// var experience = prompt("Enter your experience")
// var city = prompt("Enter your city")


// if (age > 15) {
//     console.log("Your are eligible for WEB Course");
// } else if (experience > 2) {
//     console.log("Your are eligible for WEB Course")
// } else if (city == "karachi") {
//     console.log("Your are eligible for WEB Course")
// }


// if (age > 15 || experience > 2 || city == "karachi") {
//     console.log("You are eligible for WEB course");
// }


// if (age > 15 && experience > 2 && city == "karachi") {
//     console.log("You are eligible for WEB course");
// }
// var arrey = ["muzammil ", "khan ", "asad"]
// console.log(arrey)
// console.log(arrey.length);
// console.log(arrey[0])

// var string = "khan"
// console.log(string[0]);

//           array type
// push      add value for last
// pop       remove value for last
// unshift   add value for start
// shift     remove value for start
// Splice    add ,remove value from anywhere in array
// slice    copy of array

// var array=["muzammil" ,"ali" ,"asad"]
// console.log(array);

// array.push("kamran")
// console.log(array)
// array.pop()
// console.log(array)
// array.unshift("javascript")
// console.log(array);
// array.shift()
// console.log(array);
// array.splice("0", "1" , "basit")
// console.log(array);
// array.slice("0","2" ,"false")
// console.log(array);

// For loop
// syntax
// for (var i = 0;i<=6;i++){
//     console.log(i);

// }
// console.log("outer loop" ,i);
// for (var i = 0 ; i<=0;i++){
//     console.log(i);

// }
// console.log( "outer loop", i);

// var names = ["muzammil" , "ali" ,"basit","Hamza", "ahmed" ,"nazik " ,"shezad", "imran" ,"azhar", "junaid"]
// for (var i=0 ; i<names.length;i++){
//     console.log(i, names[i])
// }
// console.log(i,"asif");
// console.log(i,"hanan",);
// console.log(i,"kamran");
// console.log(i,"asim");

// var word = prompt("enter your world")
// var reverseword = ("")
// // console.log("word");

// for (var i = word.length - 1; i >= 0; i--) {
//     // console.log(word [i]);
//     reverseword = reverseword + word[i]
// }
// if (word == reverseword) {
//     console.log(word, "is a palindrome");


// } else {
//     console.log(word, "is not a palindrome");

// }


// var Percentage = prompt("Enter your Percentage!")

// if (Percentage >= 80) {
//     alert("You have passed with A+ Grade")
// } else if (Percentage >= 70) {
//     alert("You have passed with A Grade")
// } else if (Percentage >= 60) {
//     alert("You have passed with B Grade")
// } else if (Percentage >= 50) {
//     alert("You have passed with C Grade")
// } else {
//     alert("You are Failed!")
// }

// Nessted Loop


// for (var i = 0; i < 5; i++) {
//     for (var j = 0; j < 5; j++) {
//         console.log(i, j);
//     }
// }


// Object  (Key : value)

var student = {
    fullName: "Muhammad Noman",
    city: "Karachi",
    age: 15
}


console.log(student.fullName);



