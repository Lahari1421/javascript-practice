// class Rectangle{
//     constructor(width,height){
//         this.width=width;
//         this.height=height;
//     }
//     set width(newWidth){
//         if(newWidth>0){
//             this._width=newWidth;
//         }
//         else{
//             console.error("Width must be a positive");
//         }
//     }
//       set height(newHeight){
//         if(newHeight>0){
//             this._height=newHeight;
//         }
//         else{
//             console.error("Height must be a positive");
//         }
//     }
//     get width(){
//         return `${this._width.toFixed(1)}cm`;
//     }
//     get height(){
//         return `${this._height.toFixed(1)}cm`;
//     }
//     get area(){
//         return `${(this._width*this._height).toFixed(1)}cm^2`;
//     }
//           }
// const rectangle=new Rectangle(3,4);

// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);

// ex-2


// class Person{
//     constructor(firstName,lastName,age){
//         this.firstName=firstName;
//         this.lastName=lastName;
//         this.age=age;
//     }
//     set firstName(newFirstName){
//         if(typeof newFirstName ==="string" && newFirstName.length>0){
//         this._firstName=newFirstName;
//         }
    
//     else{
//         console.error("First name must be a non-empty String");
//     }
//     }
//      set lastName(newLastName){
//         if(typeof newLastName ==="string" && newLastName.length>0){
//         this._lastName=newLastName;
//         }
    
//     else{
//         console.error("Last name must be a non-empty String");
//     }
//     }
//      set age(newAge){
//         if(typeof newAge ==="number" && newAge>=0){
//         this._age=newAge;
//         }
    
//     else{
//         console.error("Age must be a non-negative number");
//     }
//     }
//     get firstName(){
//         return this._firstName;
//     }
//     get lastName(){
//         return this._lastName;
//     }
//     get fullName(){
//         return this._firstName+" "+this._lastName;
//     }
//     get age(){
//         return this._age;
//     }
// }
// const person=new Person("Sponge","Bob",23);
// console.log(person.firstName);
// console.log(person.lastName);
// console.log(person.age);

// Destructuring

// ex-1 // swap 2 nums
// let a=1;
// let b=2;
// [a,b]=[b,a];

// console.log(a);
// console.log(b);

// const colors=["red","orange","blue","black","white"];
// [colors[0],colors[4]]=[colors[4],colors[0]];
// console.log(colors);
// // const colors=["red","orange","blue","black","white"];
// // const [firstColor,secondColor,thirdColor, ...extraColor]=colors;
// // console.log(firstColor);
// // console.log(secondColor);
// // console.log(thirdColor);
// // console.log(extraColor);


// extract values from objects
// const person1={
//     firstName: "Dagmagdola",
//     lastName: "Square",
//     age:30,
//     job:"Fry cook",
// }
// const person2={
//     firstName: "Bambarbola",
//     lastName: "Square",
//     age:30,
//   }
// const {firstName,lastName,age,job}=person1;
// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);


// function parameters

// function displayPerson({firstName,lastName,age,job="Unemployeed"})
// {
//     console.log(`name:${firstName} ${lastName}`);
//     console.log(`age: ${age}`);
//     console.log(`job: ${job}`);
// }
// const person1={
//     firstName: "Dagmagdola",
//     lastName: "Square",
//     age:30,
//     job:"Fry cook",
// }
// const person2={
//     firstName: "Bambarbola",
//     lastName: "Square",
//     age:30,
//   }


// displayPerson(person2);


// class Person{
//   constructor(name, age,...address){
//     this.name=name;
//     this.age=age;
//     this.address=new Address(...address);
//   }
// }
// class Address{
//   constructor(street,city,country){
//     this.street=street;
//     this.city=city;
//     this.country=country;
//   }
// }
// const Person1=new Person("spong",30, "121 Counch St.",
//                                       "Agnigundam",
//                                         "Mokshagundam");
// const Person2=new Person("Sunaina",33, "Dumbell St.",
//                                       "Mudhinepalli",
//                                       "Int.Waters");

// console.log(Person1.address.country);
// console.log(Person2.address.country);


// const fruits=[{name:"apple",color: "red", calories:95},
//               {name:"Jackfruit",color:"black", calories:25},
//               {name:"Pomogrante",color:"Red", calories:45},
//               {name:"Sapota",color: "Brown", calories:35},
//               {name:"Banana",color: "white", calories:95},
//               ] 
// fruits.pop({name:"Banana",color: "white", calories:95});
// console.log(fruits[2].color);
// fruits.splice(1,2);
// fruits.forEach(fruit => console.log(fruit.name));


// // Map()

// const fruitnames=fruits.map(fruit =>fruit.name);
// const fruitColors=fruits.map(fruit =>fruit.color);
// const fruitCalories=fruits.map(fruit =>fruit.calories);

// console.log(fruitnames);
// console.log(fruitCalories);
// console.log(fruitColors);


// Filter
// const xFruits = fruits.filter(
//   fruit => fruit.color.toLowerCase() === "red"
// );

// const yFruits = fruits.filter(
//   fruit => fruit.calories <= 95
// );

// const zFruits = fruits.filter(
//   fruit => fruit.name.trim() === "Banana"
// );
// console.log(xFruits);
// console.log(yFruits);
// console.log(zFruits);

// const maxFruit=fruits.reduce((max,fruit)=>fruit.calories>max.calories?fruit:max);
// console.log(maxFruit);
// const minFruit=fruits.reduce((min,fruit)=>fruit.calories<min.calories?fruit:min);
// console.log(minFruit);


// sort()

// let numbers=[1,10,2,3,8,4,6];
// numbers.sort((a,b)=>a-b);
// console.log(numbers);


// const people=[{name:"Spongebob",age:20,gpa:3.0 },
//               {name:"bob",age:22,gpa:4.0 },
//             {name:"Niloufer",age:21,gpa:5.0 }]
// people.sort((a,b)=>a.age-b.age);
// console.log(people);

// const people=[{name:"Spongebob",age:20,gpa:3.0 },
//               {name:"bob",age:22,gpa:4.0 },
//             {name:"Niloufer",age:21,gpa:5.0 }]
// people.sort((a,b)=>b.age-a.age);
// console.log(people);


// const people=[{name:"Spongebob",age:20,gpa:3.0 },
//               {name:"bob",age:22,gpa:4.0 },
//             {name:"Niloufer",age:21,gpa:5.0 }]
// people.sort((a,b)=>b.name.localeCompare(a.name));
// console.log(people);

// shuffleCards

  const cards=[`A`, 2,3,4,5,6,7,8,9,10,`J`,`Q`,`K`];
  shuffle(cards);
  console.log(cards);
  function shuffle(array){
    for(let i=array.length-1;i>0;i--){
      const random=Math.floor(Math.random()*(i+1));
      [array[i],array[random]]=[array[random],array[i]];
    }
  }