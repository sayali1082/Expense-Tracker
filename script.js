let expenseName = document.querySelector(".name");
let amount = document.querySelector(".amount");
let list = document.querySelector(".list");
let date = document.querySelector(".date");
let addBtn = document.querySelector(".button");
let tableBody = document.querySelector(".expense-list");
let p = document.querySelector(".total p")

console.log("hello")

let text =""

expenseName.addEventListener("keypress" , (e) =>{
    text += e.key
})

addBtn.addEventListener("click", function () {
    p.innerHTML = text
    text =""
});