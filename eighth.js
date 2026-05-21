const cart = ["shoes", "pants", "kurta"];

api.createOrder(cart, function () {
  api.makePayment(function () {
    api.showSummary(function () {
      api.updateWallet();
    });
  });
});

//  this is called callback hell or pyramid of doom leads to unmaintainable code
//  to avoid this we can use promises or async/await

