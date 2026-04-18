const btn = document.getElementById("btn");
const text = document.getElementById("text");
const colorName = document.getElementById("color-name");
const colors = ["red", "green", "blue", "orange", "purple", "pink"];

document.body.style.border = "2px solid black";

btn.addEventListener("click", changeColor);

function changeColor() {
    const randomIndex = Math.floor(Math.random() * colors.length);
    const currentColor = colors[randomIndex];

    document.body.style.backgroundColor = currentColor;
    text.style.color = currentColor;
}




