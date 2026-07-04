const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", () => {

    if(showPassword.checked){

        password.type = "text";

    }else{

        password.type = "password";

    }

});