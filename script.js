document.addEventListener("DOMContentLoaded", () => {
  const colorBox = document.getElementById("color-box");
  const changeBtn = document.getElementById("change-color-btn");

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  changeBtn.addEventListener("click", () => {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;

    // Optional: Show the color code on the box
    colorBox.style.display = "flex";
    colorBox.style.alignItems = "center";
    colorBox.style.justifyContent = "center";
    colorBox.style.color = "#fff";
    colorBox.style.fontSize = "1.1rem";
    colorBox.style.fontWeight = "bold";
    colorBox.style.textShadow = "0 2px 4px rgba(0,0,0,0.3)";

    // You can remove this line if you don't want the hex code displayed
    colorBox.textContent = newColor;
  });
});
