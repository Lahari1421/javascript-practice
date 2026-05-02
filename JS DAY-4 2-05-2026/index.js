
// let fruits=window.prompt("Enter fruits separated by commas").split(",");
// if(fruits.includes("Banana")){
// fruits.pop("Banana");
// console.log(fruits);
// }

// SPREAD OPERATOR it expands an array into individual elements. It is denoted by three dots (...). It can be used to create a new array by combining existing arrays or to pass elements of an array as arguments to a function.
// let fruits=["Apple","Banana","Cherry"];
// let vegetables=["carrots","Broccoli","Spinach"];

// let foods=[...fruits,...vegetables];
// console.log(foods);


//REST PARAMETER it allows a function to accept an indefinite number of arguments as an array. It is also denoted by three dots (...). It is used to gather the remaining arguments into an array when the number of arguments is not known in advance.

// function openfridge(...dolare){
//     console.log(dolare);
// }
// const food1="apple";
// const food2="banana";
// let food3="cherry";  
// openfridge(food1,food2,food3.toUpperCase());

// function sum(...numbers){
//     let total=0;
//     for(let num of numbers){
//         total+=num;
//     }
//     return total;   
// }   
// console.log(sum(5,10,15));
// console.log(sum(1,2,3,4,5,6,7,8,9,10));

// function avg(...numbers){
//     if(numbers.length===0){
//         return 0;
//     }
//     let total=0;
//     for(let num of numbers){
//         total+=num;
//     }
//     return total/numbers.length;        
// }
// console.log(avg(5,10,15));
// console.log(avg(75,100,85,90,50));

// function combineStrings(...strings){
//     return strings.join(" ");
// }
// const fullname=combineStrings("Lahari","Parasa");
// console.log(fullname);


// Callback function is a function that is passed as an argument to another function and is executed after some operation has been completed. It allows us to handle asynchronous operations and perform actions once a task is finished.

// function hello(){
//     console.log("Hello, World!");
// }   
// function greet(call){
//     console.log("Welcome to JavaScript!");
//     setTimeout(call, 1000);
// }   
// greet(hello);

// function showName(name) {
//    console.log("Welcome " + name);
// }

// function getUser(callback) {
//    let username = "Ari";
//    callback(username);
// }

// getUser(showName);


// hello();


// function hello(){
//    console.log("Hello");

//       setTimeout(function(){
//       goodbye();
//     }, 2000);
//    }
// function goodbye(){
// console.log("Goodbye");
// }


// forEach() method executes a provided function once for each array element. It is used to iterate over an array and perform a specific action on each element.

// let nums=[1,2,3,4,5];

// nums.forEach(double);
// nums.forEach(triple);
// nums.forEach(square);
// nums.forEach(cube);
// nums.forEach(display);
// function double(element,index,array){
//    array[index]=element*2;
// }
// function triple(element,index,array){
//    array[index]=element*3;
// }
// function square(element,index,array){
//    array[index]=Math.pow(element,2);
// }
// function cube(element,index,array){
//    array[index]=Math.pow(element,3);
// }
// function display(element){``
//    console.log(element);
// }


let fruits=["Apple","Banana","Cherry"];
fruits.forEach(display);
fruits.forEach(uppercase);



function uppercase(element,index,array)  {
   array[index]=element.toUpperCase();
} 
function display(element){
   console.log(element);
}
