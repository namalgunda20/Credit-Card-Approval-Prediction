const form = document.querySelector("#prediction-form");
const result = document.querySelector("#prediction-result");
const resultTitle = result.querySelector("[data-result-title]");
const resultMessage = result.querySelector("[data-result-message]");
const submitButton = form.querySelector("button[type='submit']");

const numericFields = [
  "totalGoodDebt",
  "totalIncome",
  "totalChildren",
  "yearsOfWorking",
  "applicantAge",
];

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  numericFields.forEach((field) => {
    payload[field] = Number(payload[field]);
  });

  [
    "applicantGenderMale",
    "incomeTypeWorking",
    "jobTitleLaborers",
    "familyStatusMarried",
    "incomeTypeStateServant",
  ].forEach((field) => {
    payload[field] = Number(payload[field]);
  });

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Checking profile…";
  result.hidden = true;

  try {
    const response = await fetch("/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "Unable to run the prediction.");

    result.dataset.status = data.approved ? "approved" : "rejected";
    resultTitle.textContent = data.approved ? "Approved example" : "Not an approved example";
    resultMessage.textContent = data.message;
  } catch (error) {
    result.dataset.status = "error";
    resultTitle.textContent = "Prediction unavailable";
    resultMessage.textContent = error.message;
  } finally {
    result.hidden = false;
    result.focus();
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Run prediction";
  }
});
