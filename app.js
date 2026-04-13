let count = 0;
const counter = document.querySelector(".input-box");
const red_btn = document.getElementById("minus-btn");
const reset_btn = document.getElementById("reset-btn");
const green_btn = document.getElementById("plus-btn");

red_btn.addEventListener("click", ()=>{
    count--;
    counter.innerHTML = count;
});

reset_btn.addEventListener("click", ()=>{
    count = 0;
    counter.innerHTML = count;
});

green_btn.addEventListener("click", ()=>{
    count++;
    counter.innerHTML = count;
});



