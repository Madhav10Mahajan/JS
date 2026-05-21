class Teacher {
  constructor(name, age, likes = 0) {
    this.name = name;
    this.age = age;
    this.videoLikes = likes;
  }

  intro() {
    console.log("hello my name is " + this.name + " and my age is " + this.age);
  }
  getLikes() {
    return this.videoLikes;
  }
}
let temp = new Teacher("madhav", 23);
// console.log(temp);
// console.log(temp.intro());

function Teacher2(name, age, likes = 0) {
  this.name = name;
  this.age = age;
  this.videoLikes = likes;
}

Teacher2.prototype.intro = function () {
  console.log("hello my name is " + this.name + " and my age is " + this.age);
};
Teacher2.prototype.getLikes = function () {
  return this.videoLikes;
};

let t2 = new Teacher2("rohit", 23, 2);
console.log(t2);
t2.intro();
// t2.getLikes();

class Animal {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }
  makeSound() {
    console.log("animal is making sound");
  }
}
class Dog extends Animal {
  // dog inherits animal class
  constructor(name, color, breed) {
    super(name, color); // pass to the parent constructor
    this.breed = breed;
  }
  makeSound() {
    console.log("barks");
  }
}
let dog = new Dog();
let animal = new Animal();
dog.makeSound();
animal.makeSound();
// class is blueprint which has all the attributes which we called data memebers and method functions and object is a instance of a class
// student is a class with properties like name, age, id and rohan , rahul and madhav are objects of the student class

class calc {
  constructor(num) {
    this.num = num;
  }
  add(num) {
    this.num = this.num + num;
    return this;
  }
  subtract(num) {
    this.num = this.num - num;
    return this;
  }
  multiply(num) {
    this.num = this.num * num;
    return this;
  }
  divide(num) {
    this.num = this.num / num;
    return this;
  }
  getResult() {
    return this.num;
  }
}
let c = new calc(0);
let ans = c.add(10).subtract(5).multiply(4).divide(0).getResult();
console.log(ans);

class Shape {
  constructor() {}
  getArea() {
    return 0;
  }
}
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  getArea() {
    return this.radius ** 2 * 3.14;
  }
}
class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}
let circle = new Circle(3);
let square = new Square(5);
console.log(circle.getArea());
console.log(square.getArea());

// getters are used to get the values, setters are used to set the values