const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const multiplyBtn = document.getElementById("multiply");
const divideBtn = document.getElementById("divide");

const result = document.getElementById("result");

function calculate(operator){

    const firstNumber = Number(num1.value);
    const secondNumber = Number(num2.value);

    let answer;

    if(operator === "+"){
        answer = firstNumber + secondNumber;
    }

    else if(operator === "-"){
        answer = firstNumber - secondNumber;
    }

    else if(operator === "*"){
        answer = firstNumber * secondNumber;
    }

    else if(operator === "/"){

        if(secondNumber === 0){
            result.textContent = "Cannot divide by zero";
            return;
        }

        answer = firstNumber / secondNumber;
    }

    result.textContent = "Result : " + answer;

}

addBtn.addEventListener("click", () => {
    calculate("+");
});

subtractBtn.addEventListener("click", () => {
    calculate("-");
});

multiplyBtn.addEventListener("click", () => {
    calculate("*");
});

divideBtn.addEventListener("click", () => {
    calculate("/");
});