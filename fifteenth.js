const search = () => {
  console.log("searching for query...");
};

console.log("Without Debouncing:");

search("i");
search("ip");
search("iph");
search("iphon");
search("iphone");
search("iphone 1");
search("iphone 12");
search("iphone 12 p");
search("iphone 12 pr");
search("iphone 12 pro");
search("iphone 12 pro m");
search("iphone 12 pro ma");
search("iphone 12 pro max");

// debouncing implementation there is adelay for certian time in between any 2 key strokes and if the user interupts it then the timer resets basically there should be no event for that specified time for the funciton to be called is called deouncing

function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
let betterSearchFunction = debounce(search, 100);

console.log("With Debouncing:");

betterSearchFunction("i");
betterSearchFunction("ip");
betterSearchFunction("iph");
betterSearchFunction("iphon");
betterSearchFunction("iphone");
betterSearchFunction("iphone 1");
betterSearchFunction("iphone 12");
betterSearchFunction("iphone 12 p");
betterSearchFunction("iphone 12 pr");
betterSearchFunction("iphone 12 pro");
betterSearchFunction("iphone 12 pro m");
betterSearchFunction("iphone 12 pro ma");
betterSearchFunction("iphone 12 pro max");
