const btn = document.getElementById("btn");
const code = document.getElementById("code");

function randomColor() {

    return (
        "#" +
        Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
    );

}

btn.addEventListener("click", () => {

    const color1 = randomColor();
    const color2 = randomColor();

 const gradient =
     `linear-gradient(to right, ${color1}, ${color2})`;
      document.body.style.background = gradient;

      code.textContent =
        `background: ${gradient};`;

});