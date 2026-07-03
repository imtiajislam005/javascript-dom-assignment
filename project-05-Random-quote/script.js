const quotes = [
    "Believe in yourself.",
    "Simplicity is the ultimate sophistication.",
    "Never give up.",
    "Dream big and dare to fail.",
    "Success comes from hard work.",
    "Every day is a new beginning."
];

const quote = document.getElementById("quote");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[randomIndex];

});