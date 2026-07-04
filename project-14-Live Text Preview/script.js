const textInput = document.getElementById("textInput");
const preview = document.getElementById("preview");

textInput.addEventListener("input", () => {

    if(textInput.value === ""){

        preview.textContent = "Type Something...";

    }else{

        preview.textContent = textInput.value;

    }

});