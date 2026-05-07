// function Car(make, model,year,color){
//     this.make=make,
//     this.model=model,
//     this.year=year,
//     this.color=color
//     this.drive=function(){
//         console.log(`You drive the ${this.model}`);
// }
// }
// const car1=new Car("Ford","Mustang",2024,"Black");
// const car2=new Car("Ford","Mustang",2024,"Black");
// const car3=new Car("Ford","Mustang",2024,"Black");
// const car4=new Car("Ford","Mustang",2024,"Black");

// console.log(car1.make);
// console.log(car1.model);
// console.log(car1.year);
// console.log(car1.color);

// console.log(car2.make);
// console.log(car2.model);
// console.log(car2.year);
// console.log(car2.color);

// console.log(car3.make);
// console.log(car3.model);
// console.log(car3.year);
// console.log(car3.color);

// console.log(car4.make);
// console.log(car4.model);
// console.log(car4.year);
// console.log(car4.color);

// Classes

// class Product{
//     constructor(name,price){
//         this.name=name;
//         this.price=price;
//     }
//     displayPro(){
//         console.log(`Product: ${this.name}`);
//         console.log(`Product: ${this.price.toFixed(2)}`);
//     }
//     calculateTotal(salesTax){
//         return this.price+(this.price*salesTax);
//     }
// }
// const salesTax=0.05;
// const product1=new Product("shirt",19.99);
// const product2=new Product("T-shirt",79.000);
// const product3=new Product("shirt",57.00);
// // product1.displayPro ();
// // product2.displayPro ();
// product3.displayPro ();


// const total=product3.calculateTotal(salesTax);
// console.log(`Tot Price (with tax): $ ${total.toFixed(2)}`);





// static keyword..

// class MathUtil{
//     static PI=3.14159;
//     static getDiameter(radius){
//         return radius*2;
//     }
//      static getCircumference(radius){
//         return 2*this.PI*radius;
//     }
//     static getArea(radius){
//         return this.PI*radius*radius;
//     }
// }
// console.log(MathUtil.PI);
// console.log(MathUtil.getDiameter(10));
// console.log(MathUtil.getCircumference(10));
// console.log(MathUtil.getArea(10));


// class user{
//     static userCount=0;
//     constructor(name){
//         this.name=name;
//         user.userCount++;
//     }

//     static getUserCount(){
//         console.log(`There are ${user.userCount}`);
//     }
//     sayHello(){
//         console.log(`Hello,my name is ${this.name}`);
//     }
// }
// const user1=new user("Spongebob");
// const user2=new user("Dora-The Explorer");
// console.log(user.userCount);

// user1.sayHello();
// user2.sayHello();

// user.getUserCount();



// class Animal{
//     constructor(name,ability){
//         this.name=name;
//         this.ability=ability;
//     }
// }
// class Dog extends Animal{
//     constructor(name,ability,runSpeed){
//     super(name,ability);
//     this.runSpeed=runSpeed;
//     }
// }
// class Goat extends Animal{
//     constructor(name,ability,eatSpeed){
//     super(name,ability);
//     this.eatSpeed=eatSpeed;
//     }
// }

// const dogg=new Dog("Dog","bark",25);
// const goatt=new Goat("GOAT","bark",2);

// console.log(dogg.name);
// console.log(dogg.ability);
// console.log(dogg.runSpeed);
// console.log(goatt.name);
// console.log(goatt.ability);
// console.log(goatt.eatSpeed);


// class Rectangle{

//     constructor(width, height){

//         this.width = width;
//         this.height = height;
//     }

//     set width(newWidth){

//         if(newWidth > 0){
//             this._width = newWidth;
//         }
//         else{
//             console.log("Width must be positive");
//         }
//     }

//     set height(newHeight){

//         if(newHeight > 0){
//             this._height = newHeight;
//         }
//         else{
//             console.log("Height must be positive");
//         }
//     }

//     get width(){
//         return this._width.toFixed(1);
//     }

//     get height(){
//         return this._height.toFixed(1);
//     }

//     get area(){

//         return `${(this._width * this._height).toFixed(1)} cm^2`;
//     }
// }

// const rectangle = new Rectangle(3,4);

// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);