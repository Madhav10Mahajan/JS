let obj = {
  firstName: "Madhav",
  lastName: "Mahajan",
};

let obj2 = {
  firstName: "Akshay",
  lastName: "Kumar",
};
function printName(middleName, state) {
  console.log(this.firstName + " " + middleName + " " + this.lastName + ", " + state);
}
printName.call(obj, "Singh", "Punjab");
let printMyName = printName.bind(obj2, "Singh");
printMyName("Maharashtra");

Function.prototype.myBind = function (...args) {
  let context = this;
  params=args.slice(1)
  return function (...args2) {
    let obj = args[0];
    // params=params.concat(args2);
    params=[...params,...args2]
    context.apply(obj,params);
  };
};
let printNameHelper = printName.myBind(obj2, "Singh");
printNameHelper("Maharashtra");
