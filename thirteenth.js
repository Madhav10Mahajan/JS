let obj1={
    name:'Madhav',
    printName: function(state,country){
        console.log(this.name + ' lives in ' + state + ' which is in '+country);
    }
}

let obj2={
    name:'Akshay',
}

obj1.printName('Delhi','India');
obj1.printName.call(obj2,'Chicago','USA');
obj1.printName.apply(obj2,['Chicago','USA'])

let obj3={
    name:'John',
}
let printMyName=obj1.printName.bind(obj3,'Paris','France');
printMyName();
