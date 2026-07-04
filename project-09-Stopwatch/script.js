const time = document.getElementById("time");

const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

let seconds = 0;
let interval = null;

start.addEventListener("click", () => {

    if (interval !== null) return;

    interval = setInterval(() => {

        seconds++;

        time.textContent = `${seconds} s`;

    }, 1000);

});

stop.addEventListener("click", () => {

    clearInterval(interval);

    interval = null;

});

reset.addEventListener("click", () => {

    clearInterval(interval);

    interval = null;

    seconds = 0;

    time.textContent = "0 s";

});