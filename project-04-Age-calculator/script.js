const dob = document.getElementById("dob");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", () => {
    if (dob.value === "") {
        result.textContent = "Please select your Date of Birth.";
        return;
    }

    const birthDate = new Date(dob.value);
    const today = new Date();

    // Calculate Years
    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayThisYear = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    
    if (today < birthdayThisYear) {
        age--;
        birthdayThisYear.setFullYear(today.getFullYear() - 1);
    }

    // Calculate Days 
    const oneDay = 1000 * 60 * 60 * 24;
    const days = Math.floor((today - birthdayThisYear) / oneDay);

    result.textContent = `Your Age: ${age} Years ${days} Days`;
});