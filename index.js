const displayElm = document.querySelector(".display");
const digitButtons = document.querySelectorAll(".btn-num");

const handleDigitClick = (event) => {
  const digit = event.currentTarget.textContent;

  if (displayElm.textContent.length === 9) {
    return;
  }

  if (displayElm.textContent === "0") {
    displayElm.textContent = digit;
  } else {
    displayElm.textContent += digit;
  }
};

digitButtons.forEach((button) => {
  button.addEventListener("click", handleDigitClick);
});


