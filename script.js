let count = 0;
const display = document.querySelector("#count");
const button = document.querySelector("#increment");

button.addEventListener("click", function () {
  count++;
  display.textContent = count;
});
