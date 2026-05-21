let obj1={
    name:'madhav',
    country:'India'
}

function giveIntro(){
    console.log(this.name + " " + this.country);
}
let obj2={
    name:'Akshay',
    country:'Spain'
}
giveIntro.call(obj2);
let getDetails=giveIntro.bind(obj1);
getDetails(obj1);