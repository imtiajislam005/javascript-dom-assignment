const quotes = [
   "Believe in yourself.", 
   "All that gllitters is not gold",
   "Stay hungry, stay foolish.",
   "Success is not final.",
   "Grasp all lose all",
   "Dream big and dare to fail.",
   "Do what you can.",
   "The best way to begin is to begin.",
   "Action beats intention.",
   "Progress, not perfection.",
   "Be the reason someone smiles.",
   "Every moment matters.",
];


const quote = document.getElementById("quote");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[randomIndex];

});