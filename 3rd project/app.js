// let smallImages = document.getElementsByClassName("oldImg");

// for (let i =0; i< smallImages.length; i++) {
//   smallImages[i].src= "spiderman_img.png";
//   console.log("smallImages")
// }


// console.dir(document.querySelector("h1"));

// console.dir(document.querySelector("#description"));

// console.dir(document.querySelector(".oldImg"));

// console.dir(document.querySelector("div a"));



// let links = document.querySelectorAll(".box a");

// for(link of links) {
//   link.style.color = "black";
// }

// classList.add();  - to add new classes
// classList.remove(); - to remove classes
// classList.contains(); - to check if class exists
// classList.toggle(); - to toggle between add & remove

// let para1 = document.createElement ("p");
// para1.innerText = "Hay I'm red!";
// document.querySelector("body").append(para1);

// para1.classList.add("red");

// let heading1 = document.createElement("h3");
// heading1.innerText = "I'm a blue h3!";
// document.querySelector("body").append(heading1);

// heading1.classList.add("blue");


// let div = document.createElement("div");
// let h1 = document.createElement("h1");
// let para = document.createElement ("p");

// h1.innerText = "i am in a div";
// para.innerText = "me too!";

// div.append(h1);
// div.append(para);
// div.classList.add("box");

// document.querySelector("body").append(div);


// let btn = document.querySelector("button");

// function sayHello(){
//   alert("hello")
// }

// console.log(btn);


// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//   console.log(btn);
// })

// let btns = document.querySelector("button");

// btns.addEventListener("click" , function(){
//   alert("hii");
// });

let btn = document.querySelector("button");

btn.addEventListener("click" , function(){
  let h3 = document.querySelector("h3");
  let randonColor = getRAndomColor();
  h3.innerText = (randonColor);


  let div = document.querySelector("div");
  div.style.backgroundColor = randonColor;
});

function getRAndomColor() {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);

  let color = `rgb(${red}, ${green}, ${blue})`;
  return color;
};