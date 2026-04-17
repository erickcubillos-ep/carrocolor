const redColor = document.querySelector(".red");
const blackColor = document.querySelector(".black");
const imagecard = document.querySelector(".product-image");
const feedbackBtn = document.querySelector(".feedback");
const grayColor = document.getElementsByClassName("gray");
const cartbutton = document.getElementById("button");
const itemTag = document.getElementsByTagName("h3") [0];


redColor.addEventListener("Click", function(){
    cartbutton.style.background = "red";
    itemTag.style.backgroundColor = "red";
    imagecard.style.backgroundImagen = 'url("https//i.postimg.cc/cH2pJdny/red-benz.webp")';
})


grayColor[0].addEventListener("click", function(){
    cartbutton.style.background = "gray"
    itemTag.style.backgroundColor = "gray"
    imagecard.style.backgroundImagen = 'url("https//i.postimg.cc/BvyYTMQ2/gray-benz.webp")';
})


blackColor.addEventListener("click", function(){
    cartbutton.style.background = "black"
    itemTag.style.backgroundColor = "black"
    imagecard.style.backgroundImagen = 'url("https//i.postimg.cc/NGRJXhr/black-benz.webp")';
})


const cart = () => {
    cartbutton.style.display = "none"
    feedbackBtn.style.display = "block"
}
cartbutton.addEventListener("click", cart);

const feedback = () => {
    cartbutton.style.display = "block"
    feedbackBtn.style.display = "none"
}
cartbutton.addEventListener("click", feedback);
