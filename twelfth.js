let student1 = {
  name: "Madhav",
  printName: function () {
    console.log(this.name);
  },
};
student1.printName();
let student2 = {
  name: "Akshay",
};

student1.printName.call(student2); // value of this is modified to student 2
// call,apply and bind are used for sharing methods and modify the this keyword

let student3 = {
  name: "john",
  printName: () => {
    console.log(this);
  },
};
student3.printName();
console.log(this);

