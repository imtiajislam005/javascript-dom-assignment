let count= 0;

let countText = document.querySelector("#count");
let decrementBtn = document.querySelector("#decrement");
let incrementBtn = document.querySelector("#increment");
let resetBtn = document.querySelector("#reset");

decrementBtn.addEventListener("click", () =>{
    count--;
    countText.textContent = count;
});

resetBtn.addEventListener("click", () =>{
    count = 0 ;
    countText.textContent = count;
});

incrementBtn.addEventListener("click", () =>{
    count++;
    countText.textContent = count;
});