const password = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");

const characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

const passwordLength = 8;

generateBtn.addEventListener("click", () => {

    let randomPassword = "";

    for(let i = 0; i < passwordLength; i++){

        const randomIndex = Math.floor(Math.random() * characters.length);
        randomPassword += characters[randomIndex];

    }

    password.value = randomPassword;

});