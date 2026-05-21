let p1=new Promise(function(resolve,reject){
    setTimeout(()=>{reject('P1 fail')},3000)
})
let p2=new Promise(function(resolve,reject){
    setTimeout(()=>{reject('P2 fail')},1000)
})
let p3=new Promise(function(resolve,reject){
    setTimeout(()=>{reject('P3 fail')},5000)
})

// Promise.all([p1,p2,p3]).then(function(response){
//     console.log(response);
// }).catch(function(error){
//     console.error(error);
// });

// Promise.allSettled([p1,p2,p3]).then(function(response){
//     console.log(response);
// }).catch(function(error){
//     console.error(error);
// });

Promise.any([p1,p2,p3]).then(function(response){
    console.log(response);
}).catch(function(error){
    console.error(error);
    console.log(error.errors)
    console.log(error.errors.length)
});