// script.js — Handles webpage UI, presets, and runs fitness_app.py using Pyodide (Python in the browser)

let pyodideInstance = null;
let pythonSourceCode = "";

// Fill preset test cases (Typical, Boundary, Invalid)
function fillPreset(weight, height, age, activity) {
  document.getElementById("weight").value = weight;
  document.getElementById("height").value = height;
  document.getElementById("age").value = age;
  document.getElementById("activity").value = activity;
  runCalculation();
}

// Update Boolean flag badge text and color
function updateFlagBadge(elementId, valueText, isWarningWhenTrue) {
  const badge = document.getElementById(elementId);
  badge.innerText = valueText;
  if (valueText === "True") {
    badge.className = isWarningWhenTrue ? "flag-pill flag-warn" : "flag-pill flag-true";
  } else {
    badge.className = "flag-pill flag-false";
  }
}

// Render the printed lines from fitness_app.py into the webpage cards
function renderPythonOutput(printedLines) {
  const outputText = printedLines.join("\n").trim();
  document.getElementById("console-output").innerText = outputText;

  const errorBanner = document.getElementById("error-banner");
  const resultsSection = document.getElementById("results-section");

  if (outputText.includes("Invalid inputs!")) {
    resultsSection.className = "hidden";
    errorBanner.innerText =
      "Invalid inputs! Weight, height, and age must be > 0 and activity must be between 1.2 and 1.9.";
    errorBanner.className = "error-banner";
    return;
  }

  errorBanner.className = "error-banner hidden";
  resultsSection.className = "";

  for (const line of printedLines) {
    if (line.startsWith("BMI: ")) {
      document.getElementById("bmi-value").innerText = line.replace("BMI: ", "");
    } else if (line.startsWith("Daily Calories: ")) {
      document.getElementById("calories-value").innerText =
        line.replace("Daily Calories: ", "") + " kcal";
    } else if (line.startsWith("is_underweight: ")) {
      updateFlagBadge("flag-underweight", line.replace("is_underweight: ", ""), true);
    } else if (line.startsWith("is_normal: ")) {
      updateFlagBadge("flag-normal", line.replace("is_normal: ", ""), false);
    } else if (line.startsWith("needs_attention: ")) {
      updateFlagBadge("flag-attention", line.replace("needs_attention: ", ""), true);
    }
  }
}

// Execute fitness_app.py with the current HTML form inputs
async function runCalculation() {
  const wVal = document.getElementById("weight").value;
  const hVal = document.getElementById("height").value;
  const aVal = document.getElementById("age").value;
  const actVal = document.getElementById("activity").value;

  const errorBanner = document.getElementById("error-banner");
  const resultsSection = document.getElementById("results-section");

  if (wVal === "" || hVal === "" || aVal === "" || actVal === "") {
    resultsSection.className = "hidden";
    errorBanner.innerText = "Please fill in all four fields.";
    errorBanner.className = "error-banner";
    return;
  }

  if (!pyodideInstance) {
    document.getElementById("console-output").innerText = "Still loading Python runtime, please wait...";
    return;
  }

  const inputs = [wVal, hVal, aVal, actVal];
  let inputIdx = 0;
  const printedLines = [];

  // Connect Python's input() and print() to JavaScript
  pyodideInstance.globals.set("js_input", () => inputs[inputIdx++]);
  pyodideInstance.globals.set("js_print", (text) => printedLines.push(text));

  const wrapperCode = `
def input(prompt=""):
    return js_input()

def print(*args, **kwargs):
    js_print(" ".join(str(x) for x in args))

` + pythonSourceCode;

  try {
    await pyodideInstance.runPythonAsync(wrapperCode);
    renderPythonOutput(printedLines);
  } catch (err) {
    resultsSection.className = "hidden";
    errorBanner.innerText = "Error running fitness_app.py: " + err.message;
    errorBanner.className = "error-banner";
  }
}

// Initialize Pyodide and load fitness_app.py on page startup
async function initPythonEngine() {
  const statusBadge = document.getElementById("runtime-status");

  try {
    const response = await fetch("./fitness_app.py");
    pythonSourceCode = await response.text();

    pyodideInstance = await loadPyodide();
    statusBadge.innerText = "Python 3 Ready";
    statusBadge.className = "runtime-badge runtime-ready";

    await runCalculation();
  } catch (err) {
    statusBadge.innerText = "Use Live Server / GitHub Pages";
    document.getElementById("console-output").innerText =
      "Could not load fitness_app.py over file://. Open with VS Code Live Server or GitHub Pages.";
  }
}

// Wire up button events once DOM is loaded
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("calculate-btn").addEventListener("click", runCalculation);
  document.getElementById("btn-typical").addEventListener("click", () => fillPreset(68, 172, 22, 1.55));
  document.getElementById("btn-boundary").addEventListener("click", () => fillPreset(59.94, 180, 25, 1.2));
  document.getElementById("btn-invalid").addEventListener("click", () => fillPreset(-55, 165, 20, 2.3));

  initPythonEngine();
});
