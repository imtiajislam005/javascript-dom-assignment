const randomNumber = Math.floor(Math.random() * 100) + 1;

const input = document.getElementById("guess");
const button = document.getElementById("btn");
const result = document.getElementById("result");

button.addEventListener("click", () => {

const userGuess = Number(input.value);

if(userGuess > randomNumber){

    result.textContent = "Too High";

}else if(userGuess < randomNumber){
    result.textContent = "Too Low";
}
else{
    result.textContent = "🎉 Correct Answer";
}

});