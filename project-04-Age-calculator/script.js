const dt = document.getElementById("dt");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", () => {

    if (dt.value === "") {
        result.textContent = "Please select your Date of Birth.";
        return;
    }

    const birthDate = new Date(dt.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    result.textContent = `Your Age: ${age} Years`;

});