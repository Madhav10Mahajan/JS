const cart = ["shoes", "pants", "kurta"];

api.createOrder(cart, function () {
  api.makePayment(function () {
    api.showSummary(function () {
      api.sendNotfication();
    });
  });
});

let promise = api.createOrder(cart); // return order id

promise
  .then(function (orderId) {
    console.log(orderId);
    return orderId;
  })
  .then(function (orderId) {
    return api.makePayemnt();
  })
  .then(function () {
    return api.showSummary();
  })
  .then(function () {
    api.sendNotification();
  })
  .catch(function (error) {
    console.log(error);
  });

function createOrder(cart){
    return new Promise(function(resolve,reject){

        // //
        if(validateCart(cart)){
            resolve('order successful');
        } else {
            reject('Invalid cart');
        }
    })
}