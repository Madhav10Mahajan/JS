// by default the events foloow bubbling i.e the event starts from the inner most child and then goes to the top most parent
// in this specific case an on click event starts from the child -> parent -> grand parent / bottom up
document.querySelector(".grand-parent").addEventListener(
  "click",
  function (event) {
    event.stopPropagation();
    console.log("grand parent clicked");
    // console.log("event: ", event);
    // console.log(this);
    // console.log("event target: ", event.target);
    // console.log("event currentTarget: ", event.currentTarget);
    //   console.log("this target: ", this.target);
  },
  false,
);
document.querySelector(".parent").addEventListener(
  "click",
  function (event) {
    event.stopPropagation();
    console.log("parent clicked");
    // console.log(this);
    // console.log("event target: ", event.target);
    // console.log("event currentTarget: ", event.currentTarget);
  },
  false,
);

document.querySelector(".child").addEventListener(
  "click",
  function (event) {
    event.stopPropagation();
    console.log("child clicked");
    // console.log(this);
    // console.log("event target: ", event.target);
    // console.log("event currentTarget: ", event.currentTarget);
  },
  false,
);

// event.target, this.target, event.currentTarget
// current.target is the current element on which the event is fired like in this case the event
// goes from child to parent to grand parent so for each of them the current target would their respective elements only
// for child => <div>Child</div> similary for parent & grand parent
// event.target is the origin of that event the first click as made on which element
// this.event is also same as event.currenttarget

// reverse of this capturing i.e top down grand parent -> parent -> child pass this as the 3rd argument in the event listener {capture:true}
// there are few events that dont bubble like focus blure etc
// ways to stop bubbling and capturing event.stopPropogation()
