//console.log(`HELLO WORLD`);
//console.log(`HELLO`);
//window.alert(`HELLO WORLD`);
//window.alert(`HELLO`);
//document.getElementById(`my`).textContent = `HELL`;
//document.getElementById(`myP`).textContent = `This `;


//let age=25;
//let price=10.99;
//let gmail='john.doe123@example.com';
//console.log(typeof price);
//console.log(`The entered Gmail is: ${gmail}`);
//let online=true;
//let important=false;
//console.log(`Bro is Online: ${online}`);
//let firstname="John";
//let age=30;
//let student=false;

//document.getElementById("p1").textContent = `Your name is ${firstname}`;
//document.getElementById("p2").textContent = `You are ${age} years old.`;
//document.getElementById("p3").textContent = `Are you a student? ${student}`;

//  let students=30;
//  console.log(students);

//  students=35;


// Create two variables a = 10 and b = 5.
// Print their:

// sum
// difference
// product
// division

// let a=10;
// let b=5;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a%b);


//Arithmetic Assignment Operators
// let students=30;

// students +=1;
// students -=1;
// students *=2;
// students /=2;
// students %=2;
// students **=2;
// console.log(students);

// //Operator precedence
//  let result = 10 + 15 * 2; 
//  console.log(result);

// let age=21;
// let Id=true;
// if (age>18 && Id==true){
//     console.log(`You can enter the club`);
// }else{
//     console.log(`You cannot enter the club`);
// }   

// let p=4;
// if (p%2==0 p%2==0.5){
//     console.log(`The number is even`);
// }else{
//     console.log(`The number is odd`);
// }
// console.log((5 + 3) * 2 > 10 && "Hi" == "Hi");
// 8*2=16
// 16>10=true 
// true && true = true

// console.log((2-1) * 5 > 3 || "Hello" === "hello");
// 1*5=5
// 5>3=true
// "Hello" === "hello"=false
// true || false = true
// console.log(2 * 3 + 4 > 9 ? "Win" : "Lose");
// 6 + 4 = 10
// 10 > 9 = true
// true ? "Win" : "Lose" = "Win"

////windowprompt

// let username;
// username=window.prompt(`TELL Name`);
// console.log(username);
// let username;
// document.getElementById("MySub").onclick=function(){
//     username=document.getElementById("myText").value;
//     document.getElementById("MyH1").textContent=`Hello ${username}`
// }


//  let age=window.prompt("Age in years");
//  age=Number(age);
//  age+=1;
//  console.log(age, typeof age);

// let x=21-1;
// let y="Crime"
// let z=true;

// x=String(x);
// y=Number(y);
// z=String(z);


// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

// function HBD(username, age){
//     console.log(`HBD TO U! ${username}`);
//     console.log(`Happy ${age}`);
// }
// HBD("JOLLY", 25);

// function add(x,y){
//     let result=x+y;
//     return result;
// }
// function Sub(x,y){
//     let result=x-y;
//     return result;
// }
// function Mul(x,y){
//     let result=x*y;
//     return result;
// }


//FUNCTION-WITH-RETURN

// function Eve(x){
//     if(x%2===0){
//         return "Even"
//     }
//     else{
//         return "False"
//     }
// }



// function odd(y){
//     return y%2!==0 ? true : false;
// }
// console.log(add(5,9));
// console.log(Sub(5,9));
// console.log(Mul(5,9));
// // console.log(Eve(6))
// console.log(odd(6))

// //FUNCTION-ARG
//  function greet(name){
//    console.log("BAHUBALI IS " + name);
// }

// bahubali("INDIAN BLOCKBUSTER");
// bahubali("PAN WORLD CRAZE GRASPER");

// ////FUNCEXPRESSION
// let bahubali= function greet(name){
//    console.log("BAHUBALI IS " + name);
// }

// bahubali("INDIAN BLOCKBUSTER");
// bahubali("PAN WORLD CRAZE");



// //scope
// let x=3;

// function1();

// function function1(){
//     let x=1;
//     return x;
// }
// function function2(){
//     let x=2;
//     return x;
// }
// function function3(){
//     let result= function1() * function2();
// console.log(result);
// }
// function3();


// square using func

// function square(num){
//     return num*num;
// }
// console.log(square(5));

// biggernum

// function max(a,b){
//     if(a>b){
//         return "a"
//     }
//     else{
//         return "b"
//     }
// }
// console.log(max(10,0.5));


// Oddnum
// function Odd(num){
//     if(num%2!==0){
//         return "Odd"
//     }
//     else{
//         return "NotOdd"
//     }
// }
// console.log(Odd(7));

//  function greet(name="Ari"){
//     return name;
// }
// console.log(greet());

// const PI=3.14;
// let radius;
// let circumference;
// radius= window.prompt(`Enter radius:`);
// radius=Number(radius);
// circumference=2*pi*radius;
// console.log(circumference);



// const PI=3.14;
// let radius;
// let circumference;
// document.getElementById("Mysub").onclick=function(){
//     radius=document.getElementById("myText").value;
//     radius=Number(radius);
//     circumference=2*PI*radius;
// document.getElementById("myH3").textContent=circumference + "cm";
// }

// let age=window.prompt(`Age:`);
// if(age>18)
//  {
//     console.log("Major");
//  }
//  else if(age==0){
//     console.log("Not Born");
//  }
// else{
//     console.log("Minor");
// }
// let age = 16;
// console.log(age < 18 ?  "Minor" : "Adult");

// let num=window.prompt("Enter number");
// let result= num>0 ? "positive" :
//     num==0? "Zero":
//     num<0 ? "Negative": "Negative"
//     console.log(result);

// FuNEXP
// function greet(){
//     console.log("Hell");
// };
// greet();

// let greet=()=>{
//     console.log("HI")
// };
// greet();



// //COUNTER PROGRAM
// const decreaseBtn=document.getElementById("decreaseBtn");
// const increaseBtn=document.getElementById("increaseBtn");
// const resetBtn=document.getElementById("resetBtn");
// const countLabel=document.getElementById("countLabel");
// let count=0;

// increaseBtn.onclick=function(){
//     count++;
//     countLabel.textContent=count;
// }

// decreaseBtn.onclick=function(){
//     count--;
//     countLabel.textContent=count;
// }
// resetBtn.onclick=function(){
//     count=0;
//     countLabel.textContent=count;
// }




// let x=81;
// let y=2;
// let z;
// // z=Math.round(x);
// // z=Math.trunc(x);
// // z=Math.ceil(x);
// // z=Math.floor(x);
// // z=Math.sqrt(x);
// // z=Math.pow(x,y);
// // z=Math.sin(x);
// z=Math.cos(x);
// // z=Math.tan(x);

// console.log(z); 

// let day="Monday";
// switch(day){
//     case 1: 
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3: 
//         console.log("Wednesday");
//         break;
//     default:
//         console.log(`${day} is not a valid day`)// Add more cases as needed
// }

// let testgrade=34;
// let lettergrade;

// switch(true){
//     case testgrade>=90:
//         lettergrade="A";
//         break;
//     case testgrade>=80:
//         lettergrade="B";
//         break;
//     case testgrade>=70:
//         lettergrade="C";
//         break;
//     case testgrade>=60:
//         lettergrade="D";
//         break;
//     case testgrade>=35:
//         lettergrade="E";
//         break;
//     default:
//         lettergrade="F";
// }
// console.log(lettergrade);

// let text="Hello";
// let text1="Im Chitti-The Robot"
// let text2=text+" "+text1;
// console.log(text2);

// let x=5+5;
// let y= x + "5";
// console.log(y);

// let greet=function(){
//     console.log("Welcome");
// };
// greet();

// let greet=()=>{
//     console.log("Aaya Sher");
// };
// greet();

// function multiply(a,b){
//     return a*b;
// }
// let result=multiply(5,9);
// console.log(result);


// let str="Hello World";
// console.log(str.length);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase()); 
// console.log(str.includes("World"));
// console.log(str.indexOf("o"));
// console.log(str.slice(7,10));
// console.log(str.lastIndexOf("o"));
// console.log("world".substring(0,4));

// let x=10;
// x**=15.1;
// console.log(x);

// let str1="I Like Tea & Coffee";
// let str2=str1.replace("Tea &","only");
// console.log(str2);

// let num=window.prompt("Enter a number");
// num=Number(num);
// if(num>0  && num%2==0){
//     console.log("Positive Even");
// }
// else if (num>0 && num%2!==0){
//     console.log("Positive Odd");
// }
// else if(num<0 && num%2==0){
//     console.log("Negative Even");
// }
// else if(num<0 && num%2!==0){
//     console.log("Negative Odd");
// }
// else if(num==0){
//     console.log("Zero");
// }   



// let str="Hello World";
// console.log(str.split("").reverse().join(""));


// let phnnum=window.prompt("Enter a phone number");
// phnnum=phnnum.padEnd(10,"0");
// if(phnnum.length!==10 || phnnum.startsWith(" ") || phnnum.startsWith("0")){
//     console.log("Invalid phone number");   
// }
// else{
//     console.log(`${phnnum} is a valid phone number`);
// }
// for(let i=1; i<=10; i++){
//     console.log("5**" +i+ "="+ 3**i);
// }


// let FN="Lahari Parasa"
// let FirstN=FN.slice(0,FN.indexOf(" "));
// let LastN=FN.slice(FN.indexOf(" ")+1);
// console.log(FirstN);
// console.log(LastN);

// const email=window.prompt("Enter your email");
// let username=email.slice(0,email.indexOf("@"));
// let domain=email.slice(email.indexOf("@")+1);
// console.log(`Username: ${username}`);
// console.log(`Domain: ${domain}`);


////////////////NO METHOD CHAINING/////////////


// let username=window.prompt("Enter username");
// let username1=username.trim();

// let letter=username1.charAt(0);
// letter= letter.toUpperCase();

// let rest=username1.slice(1);
// rest=rest.toLowerCase();
// username=letter+rest;

// console.log(username);

// With method chaining
// let username=window.prompt("Enter username");
//  username=username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();

// console.log(username);



// const name="3.14";
// let name1=3.14;
// if(name1 !== name){
//     console.log("NotEqual");
// }
// else{
//     console.log("Equal");
// }



// let username=window.prompt("Enter username");

// while(username.trim().length===0){
//     console.log("Username cannot be empty. Please enter a valid username.");
//     username=window.prompt("Enter username");
// }
// console.log(`Username: ${username}`);

// let fruits=["Apple","Banana","Cherry"];
// let i=0;
// while(i<fruits.length){
//     console.log(fruits[i]);
//     i++;
// }


// let loggedIn=false;
// let username;
// let password;
// while(!loggedIn){
//     username=window.prompt(`Enter username`);
//     password=window.prompt(`Enter password`);

//     if(username === "admin" && password === "password123"){
//         loggedIn=true;
//        ------ console.log("Login successful!");
//     } 
//     else{
//         console.log("Invalid credentials. Please try again.");
//     } 
// }       
// function factorial(n){
//     if(n===0 || n===1){
//         return 1;
//     }
//     else{
//         return n*factorial(n-1);
//     }

// const hello=function(){   
//      console.log("Hello");
// }   
// hello();

// let numbers=[1,2,3,4];
// let max=Math.max(...numbers);
// let min=Math.min(...numbers);
// console.log(max);
// console.log(min);

// let fruits=["Apple","Banana","Cherry"];
// let vegetables=["carrots","Broccoli","Spinach"];

// let foods=[...fruits,...vegetables,"Eggs","milk"];

// console.log(foods);

// let arr=[1,2,3,4,5];
// arr.push(6);
// let cop=[...arr];
// let comb=[...arr,...cop];
// console.log(comb);

// let user = {name:"Ari", age:21};
// let clone={...user, city:"Hyderabad"};
// console.log(clone);

// let fruits=window.prompt("Enter fruits separated by commas").split(",");
// if(fruits.includes("Banana")){
// fruits.pop("Banana");
// console.log(fruits);
// }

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

function avg(...numbers){
    let total=0;
    for(let num of numbers){
        total+=num;
    }
    return total/numbers.length;        
}
console.log(avg(5,10,15));
console.log(avg(1,2,3,4,5,6,7,8,9,10));