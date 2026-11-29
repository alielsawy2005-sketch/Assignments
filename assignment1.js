//[Q1] 

// let num = Number("123");
// console.log(num+7);

// Q[2]

// let x = (0);
//     if (!x==true){
// console.log("invalid")}
// else { console.log(x);
// }


// Q[3]

// for (let x = 1 ; x<=10; x++) {      
//   if  (x%2==0)
// continue 
// else console.log(x)}


// Q[4]

// let arr = [1,2,3,4,5];
// let result = arr.filter(function(num){
//     return num %2 == 0;
// });
// console.log(result);

// Q[5]

// let arr1=[1,2,3];
// let arr2=[4,5,6];
// console.log(...arr1,...arr2)

// Q[6]
// function getday(day){
//     switch(day){
//     case 1: 
//     return("saturday");
//     case 2 : 
//     return("sunday");
//     case 3:
//     return("monday");
//     case 4:
//     return("tuesday");
//     case 4 : 
//     return("wednesday");
//     case 5: 
//     return("thursday");
//     case 6 :
//     return("friday");
//  }}
//  console.log(getday(1));


// Q[7]

// let arr = ["a","ab","abc"]
// let result = arr.map(function(num){
//     return num.length
// })
// console.log (result)

// Q[8]

// function getnum (num){
//     if (num%3===0 && num%5===0)
//         return("divisble by both")
//     else 
//         return("not divisble by 3 and 5")
// }
// console.log(getnum(10))

// Q[9]

// const square =(num) => {
//     return num*num
// }
// console.log(square(5));

// Q[10]
// Question 10:
// function getPersonInfo(per){
// const {name, age} = per;
// return '{name} is ${age} years old`;

// }

// const per = {name: "Ali", age: 21};
// console.log(getPersonInfo(person));

//[Q]11
// function sum(...numbers) {
// return numbers.reduce((total, num) => total+num, 0);
// }
// console.log(sum(1,2,3,4,5));

// Q[12]
// function getSuccess(){
//   return new Promise((resolve)=>{
//       settimeout(() => {
//   resolve("success");}, 3000);

//       });
//   }
// getSuccess().then((message) => {
// console.log(message);

// });
// Q[13]:
// function findLargest(arr) {
//    let max = arr[0];

//   for (let i = 1; i < arr.length; i++){
// if(arr(i) > max){
// max = arr[i];

// }

//    }
//    return max;
// }
// console.log(findlargest([1,2,3,4,7]));
// Q[14]:

// function getkeys(obj) {
//   return Object.keys(obj);// }
// console.log(getkeys({name: "Ali", age:21}));

// Q[15]
// function splitwords(str) {
// return str.split(" ");
// }
// console.log(splitwords("The quick brown fox"));

// Essay
// 1- It can executes a function for each element in an array, 
// but for of It makes loops through the values of an array or other iterable.

// 2-Hoisting is moving declarations to the top of the scope before execution, 
// TDZ is aperiod when Let and Const variables cannot br accessed before intialization.

// 3- == compares values and converts their types if needed,
// but === compares values and types without conversion.

// 4- It is used to handele errors in async operations. it catches errors from failed promises
// when using await, preventing the program from crashing the unexpected.

// 5- It changes data type manually while type coercion is changing a data type automatically.
