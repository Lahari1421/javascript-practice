// check/////////
// let Name=prompt("Enter your name");
// console.log(Name);
////////
//DAY-5 3/05/2026
// Callback example



// function main(callback){
//    console.log("Start");
//    callback();
//    console.log("End");
// }

// main(function(){
//    console.log("Middle");
// });

// function circle(radius){
//     return Math.PI*radius*radius;
// }
// function square(side){
//     return side*side;
// }
// function triangle(side){
//     return (Math.sqrt(3)/4)*side*side;
// }
// function calculate(value,callbacks){
//     return callbacks(value);
// }
// console.log(calculate(5,circle));
// console.log(calculate(5,square));
// console.log(calculate(5,triangle));

//Practice-callbacks-easy

// function greet(name, callback){
//     console.log("Hello World!");
//     callback(name);
// }
// greet("Ari", function(name){
//     console.log("Welcome, " + name);
// }); 


// function sayHi(callback)   {
//     console.log("Hi!");
//     callback();
// }
// sayHi(function(){
//     console.log("Bye");
// })

// function showNumber(num,callback){
//     callback(num);
// }
// showNumber(5,function(num){
//     console.log(num*num);
// });

// function task(callback){
//     console.log("Task started");
//     callback();
// }
// task(function(){
//      console.log("Task completed");
// })


// function FoodOrd(callback){
//     console.log("Cooking..");
//     callback();
// }
// FoodOrd(function(){
//     console.log("Food Ready!"); 
// })

// Medium-callback-practice


// function add(a,b){
//     return a+b; 
// }
// function sub(a,b){
//     return a-b;
// }
// function mul(a,b){
//     return a*b;
// }
// function div(a,b){
//     return a/b;
// }
// function cal(a,b,call){
//     return call(a,b);
// }
// console.log(cal(10,5,add));
// console.log(cal(10,5,sub));
// console.log(cal(10,5,mul));
// console.log(cal(10,5,div));

// function processName(name, callback){
//     let result=callback(name);
//     console.log(result);
// }

//     function toUpper(str){
//         return str.toUpperCase();
//     }
// processName("ari",toUpper);
