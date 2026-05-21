let promise =new Promise(function(resolve,reject){
    setTimeout(()=>{
        resolve("Success");
    },2000)
})

function getData(){
    promise.then((data)=>{
        console.log(data);
    })
    console.log("Hello");
}

async function handlePromise(){
    const val=await promise; // wait until the promise is resolved 
    console.log('Madhav');
    console.log(val);
}

handlePromise();
// getData();