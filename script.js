// script.js : Result Calculator
const box1 = document.getElementById("marks1");
const box2 = document.getElementById("marks2");
const box3 = document.getElementById("marks3");
const calcBtn = document.getElementById("calcBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");
calcBtn.addEventListener("click", () => {
// 3b. Check the marks: stop if any box is empty

if (box1.value === "" || box2.value === "" || box3.value === "") {
result.textContent = "Please enter marks for all three subjects.";
result.className = "fail";
return;
}
const m1 = Number(box1.value);
const m2 = Number(box2.value);
const m3 = Number(box3.value);
// 3b. Check the marks: stop if any mark is below 0 or above 100
if (m1 < 0 || m1 > 100 || m2 < 0 || m2 > 100 || m3 < 0 || m3 > 100) {
result.textContent = "Marks must be between 0 and 100.";
result.className = "fail";
return;
}
// Step 2: calculate
const total = m1 + m2 + m3;
const average = total / 3;
// Step 3: find the grade
let grade = "";
if (average >= 80) {
grade = "A";
} else if (average >= 65) {
grade = "B";
} else if (average >= 50) {
grade = "C";
} else {
grade = "F";
}
// Step 4: show the result
result.textContent = "Total: " + total + " | Average: " + average.toFixed(2) +
" | Grade: " + grade;
// 3c. Pass or fail: apply CSS class based on grade
if (grade === "F") {
result.className = "fail";
} else {
result.className = "pass";
}
});

// 3d. My feature: Clear button that empties the three boxes and resets the
result
clearBtn.addEventListener("click", () => {
box1.value = "";
box2.value = "";
box3.value = "";
result.textContent = "";
result.className = "";
});