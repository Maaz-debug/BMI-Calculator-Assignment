function calculateBMI() {
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value/100;
    const progress = document.getElementById("progress");
    const result = document.getElementById("result");

    if (weight && height) {
        const bmi = (weight/(height * height)).toFixed(1);
        result.innerHTML = `your BMI ${bmi}`;

        const percentage = Math.min((bmi/40) * 100, 100);
        progress.style.width = percentage + "%";

     if (bmi < 18.5) {
        progress.style.background = "#87CEFA"; // blue
     }  else if (bmi < 24.9) {
        progress.style.background = "#90EE90"; // green
     } else if (bmi < 29.9) {
        progress.style.background = "#FFD580"; // orange
     } else {
        progress.style.background = "#FF6F61"; // red
     }
    } else {
        result.innerHTML = "⚠ Enter valid values!";
        progress.style.width = "0";
    }
}