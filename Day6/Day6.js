// forEach()-method used to iterate over the elements of an array and apply a specific function(callback)

// let numbers=[1,2,3,4,5];
// numbers.forEach(display);
// function display(element){
//     console.log(element);
// }

// let nums=[1,2,3];
// nums.forEach(function(nums){
//     console.log(nums*2)
// })

// callback()
// hello(wait);
// function hello(callback){
//     console.log("hello");
//     callback();
// }
// function wait(){
//     console.log("Wait");
// }
// function leave(){
//     console.log("leave")
// }



// sum(displayConsole,1,2);

// function sum(callback,x,y){
//     let result=x+y;
//     callback(result);
// }
// function displayConsole(result){
//     console.log(result);
// }

// let a=10;
// let b=20;


// a=a+b;
// b=a-b;
// a=a-b;

// console.log(a);
// console.log(b);



// objects

// let person = {
//   name: "Lahari",
//   age: 21,
//   greet() {
//     console.log("Hello " + this.name);
//   }
// };

// person.greet();



// let car={

//     brand:"Hyundai",
//     Model: "Creta",
//     Price: 10.79,

//         getDetails(){
//             console.log("Brand:",this.brand);
//             console.log("Brand:",this.Model);
//             console.log("Brand:",this.Price," Lakhs");
// }
// };
// car.getDetails();


  
// const person1 = {
//   firstname: "squad",
//   lastname: "sword",
//   age: 30,
//   isEmployed: true,

//   sayHello() {
//     console.log("I'm squad sword");
//   },

//   eat() {
//     console.log("I am eating COFFEE ICECREAM");
//   }
// };

// const person2 = {
//   firstname: "Squad II",
//   lastname: "sword",
//   age: 30,
//   isEmployed: false,

//   sayHello() {
//     console.log("I'm squad II sword");
//   },

//   eat() {
//     console.log("I am eating POPCORN");
//   }
// };


// person1.eat();
// person2.eat();

// const person1={
//     name:"spongebob",
//     favFood:"Chicken",
//     sayHello: function(){console.log(`This is ${this.name}`)},
//     eat: function(){console.log(` ${this.name} is ${this.favFood}`)},
// }
// const person1={
//     name:"spongebob",
//     favFood:"Chicken",
//     sayHello: function(){console.log(`This is ${this.name}`)},
//     eat: function(){console.log(` ${this.name} is ${this.favFood}`)},
// }
// person1.eat();


// constructors

// function Student(name, marks) {
//   this.name = name;
//   this.marks = marks;

//   this.getResult = function () {
//     return this.marks >= 40 ? "Pass" : "Fail";
//   };
// }

// const s1 = new Student("Lahari", 85);
// const s2 = new Student("Ram", 30);

// console.log(s1.getResult());
// console.log(s2.getResult());




// function Rectangle(width, height) {
//   this.width = width;
//   this.height = height;

//   this.getArea = function () {
//     return this.width * this.height;
//   };
// }


// function Student(name, marks) {
//   this.name = name;
//   this.marks = marks;

//   this.getAverage = function () {
//     let total = 0;
//     for (let m of this.marks) {
//       total += m;
//     }
//     return total / this.marks.length;
//   };
// }
// const s1 = new Student("Ram", [80, 90, 85]);
// console.log("Average:", s1.getAverage());


// function User(name, role = "guest") {
//   this.name = name;
//   this.role = role;

//   this.getRole = function () {
//     console.log(`${this.name} is a ${this.role}`);
//   };
// }

// const u1 = new User("Lahari");
// const u2 = new User("AdminUser", "admin");

// u1.getRole();
// u2.getRole();

// const r1 = new Rectangle(5, 10);
// console.log("Area:", r1.getArea());
// function BankAccount(name, balance) {
//   this.name = name;
//   this.balance = balance;

//   this.deposit = function (amount) {
//     this.balance += amount;
//   };

//   this.withdraw = function (amount) {
//     if (amount > this.balance) {
//       console.log("Insufficient balance");
//     } else {
//       this.balance -= amount;
//     }
//   };

//   this.getBalance = function () {
//     console.log(`Balance: ₹${this.balance}`);
//   };
// }

// const acc = new BankAccount("Lahari", 5000);
// acc.deposit(2000);
// acc.withdraw(3000);
// acc.getBalance();

// Inheritance
// class Parent {
//   greet() {
//     console.log("Hello from Parent");
//   }
// }

// class Child extends Parent {
// }

// const c1 = new Child();
// c1.greet();


// class Parent {
//   constructor(name) {
//     this.name = name;
//   }
// }

// class Child extends Parent {
//   constructor(name) {
//     super(name); 
//   }
// }

// const c1 = new Child("Lahari");
// console.log(c1.name);

// class Parent {
//   greet() {
//     console.log("Hello");
//   }
// }

// class Child extends Parent {
//   speak() {
//     console.log("I am child");
//   }
// }

// const c1 = new Child();
// c1.greet();
// c1.speak();


// Methodverride

// class Parent {
//   greet() {
//     console.log("Hello from Parent");
//   }
// }

// class Child extends Parent {
//   greet() {
//     console.log("Hello from Child");
//   }
// }

// const c1 = new Child();
// c1.greet();


// class Parent {
//   greet() {
//     console.log("Hello from Parent");
//   }
// }

// class Child extends Parent {
//   greet() {
//     super.greet();
//     console.log("Hello from Child");
//   }
// }

// const c1 = new Child();
// c1.greet();
