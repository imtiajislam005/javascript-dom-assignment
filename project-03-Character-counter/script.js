const text = document.getElementById("text");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");

text.addEventListener("input", () => {

    const value = text.value;

    charCount.textContent = value.length;

    const words = value.trim().split(/\s+/);

    if(value.trim() === ""){
        wordCount.textContent = 0;
    }else{
        wordCount.textContent = words.length;
    }

});