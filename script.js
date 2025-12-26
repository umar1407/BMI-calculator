const button = document.querySelector(".btn");

button.addEventListener("click", function () {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;

  if (height === "" || weight === "") {
    alert("Please enter both height and weight");
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  document.getElementById("result").textContent =
  "Your BMI is: " + bmi;

});

