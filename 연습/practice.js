// const daysOfWeek=["mon","tue","thu","wen","fri","sat"];

// console.log(daysOfWeek[5]);

// daysOfWeek.push=["sun"];

//------------------------------------------------------------------

// const player={
//     name : "kanghyeon",
//     points:100,
//     handsome:true,
// };

//------------------------------------------------------------------

// console.log(player)
// player.points+=10
// console.log(player.points)

//------------------------------------------------------------------

// function plus(a,b){
//     console.log(a+b);
// }
// plus(15,5)

//------------------------------------------------------------------

// function divide(a,b){
//     console.log(a/b);
// }
// divide(12,4)

//------------------------------------------------------------------

// function sayHello(nameOfPerson,age){
//     console.log("Hello my name is "+nameOfPerson+" and I'm "+age);
// }
// sayHello("eunjun",17);
// sayHello("kanghyeon",17);

//------------------------------------------------------------------

// const player={
//     name:"kanghyeon",
//     age:17,
// }
// console.log(player);
// player.footSize=270;
// console.log(player);
// player.face="handsome";
// console.log(player);

//------------------------------------------------------------------

// const age = prompt("how old are you?");
// console.log(typeof age);

// const age = prompt("how old are you?");
// console.log(age,parseInt(age));

// const age = parseInt(prompt("how old are you?"));

// if(isNaN(age)){
//     console.log("Please write a number")
// }

// const title= document.getElementById("title");

// title.innerText="kanghyeon";

// console.log(title.id);
// console.log(title.className);

// const hellos = document.getElementsByClassName("hi");

// console.log(hellos);

//------------------------------------------------------------------

// const title = document.querySelector("div.hello:first-child h1");

// console.dir(title);

// title.style.color = "blue";

//------------------------------------------------------------------

// const title = document.querySelector("div.hello:first-child h1");
// function handleTitleClick() {
//   console.log("title was a clicked!");
// }
// title.addEventListener("click", handleTitleClick);

//------------------------------------------------------------------

const title = document.querySelector("div.hello:first-child h1");

console.dir(title);

function handleTitleClick() {
  title.style.color = "blue";
}

function handleMouseEnter() {
  title.innerText = "Mouse in here";
}

function handleMouseLeave() {
  title.innerText = "Mouse is gone";
}

function handleWindowRisize() {
  document.body.style.background = "tomato";
}

function handleWindowCopy() {
  alert("copier!");
}

function handleWindowOffline() {
  alert("No wifi");
}

function handleWindowOnline() {
  alert("All good");
}

title.addEventListener("click", handleTitleClick);
title.addEventListener("mouseenter", handleMouseEnter);
title.addEventListener("mouseleave", handleMouseLeave);

window.addEventListener("resize", handleWindowRisize);
window.addEventListener("copy", handleWindowCopy);
window.addEventListener("offline", handleWindowOffline);
window.addEventListener("online", handleWindowOnline);

//------------------------------------------------------------------

// const h1 = document.querySelector("div.hello:first-child h1")

// console.dir(h1);

// function handleTitleClick(){

//     const currentColor = h1.style.color;
//     let newColor;
//     if(currentColor === "blue"){
//         newColor = "tomato";
//     }
//     else{
//         newColor = "blue";
//     }
//     h1.style.color = newColor;
// }

// h1.addEventListener("click",handleTitleClick);

//------------------------------------------------------------------

// const h1 = document.querySelector("div.hello:first-child h1");

// function handleTitleClick(){
//     if(h1.className==="active"){
//         h1.className="";
//     }
//     else{
//         h1.className="active";
//     }
// }

// h1.addEventListener("click",handleTitleClick);

//------------------------------------------------------------------

// const h1 = document.querySelector("div.hello:first-child h1");

// function handleTitleClick() {
//   const clickedClass = "clicked";
//   if (h1.classList.contains(clickedClass)) {
//     h1.classList.remove(clickedClass);
//   } else {
//     h1.classList.add(clickedClass);
//   }
// }

// h1.addEventListener("click", handleTitleClick);

//------------------------------------------------------------------

// const h1 = document.querySelector("div.hello:first-child h1");

// function handleTitleClick() {
//   h1.classList.toggle("clicked");
// }

// h1.addEventListener("click", handleTitleClick);
