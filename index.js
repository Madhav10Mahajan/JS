document.getElementsByClassName("child")[0].addEventListener("click", function () {
  console.log("child clicked");
},true);

document.getElementsByClassName("parent")[0].addEventListener("click", function () {
  console.log("parent clicked");
},true);

document.getElementsByClassName("grandparent")[0].addEventListener("click", function () {
  console.log("grand parent clicked");
},false);
