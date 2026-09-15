const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    if (navLinks.classList.contains("show")) {
      menuBtn.innerHTML = "&times;";
    } else {
      menuBtn.innerHTML = "&#9776;";
    }
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      if (navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
        menuBtn.innerHTML = "&#9776;";
      }
    });
  });
}

const bmiForm = document.getElementById("bmi-form");

const bmiValue = document.getElementById("bmi-value");

const bmiStatus = document.getElementById("bmi-status");

bmiForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const height = Number(document.getElementById("height").value);

  const weight = Number(document.getElementById("weight").value);

  if (height <= 0 || weight <= 0) {
    bmiValue.textContent = "--";

    bmiStatus.textContent = "Please enter valid height and weight.";

    return;
  }

  const heightInMeter = height / 100;

  const bmi = weight / (heightInMeter * heightInMeter);

  bmiValue.textContent = bmi.toFixed(1);

  // BMI Category

  if (bmi < 18.5) {
    bmiStatus.textContent = "Underweight";
  } else if (bmi < 25) {
    bmiStatus.textContent = "Normal weight";
  } else if (bmi < 30) {
    bmiStatus.textContent = "Overweight";
  } else {
    bmiStatus.textContent = "Obesity";
  }
});
