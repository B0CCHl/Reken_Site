const metricUnits = {
    lengte: ["mm", "cm", "dm", "m", "dam", "hm", "km"],
    oppervlakte: ["mm²", "cm²", "dm²", "m²", "dam²", "hm²", "km²"],
    inhoud: ["mm³", "cm³", "dm³", "m³", "dam³", "hm³", "km³"],
};
const metricSelect = document.getElementById("MetrischSelect"), form = document.querySelector("form");
const randomInput = document.getElementById("RandomMetrischInvoer"), randomUnitLabel = document.getElementById("RandomEenheid");
const answerInput = document.getElementById("MetrischAntwoord"), unitLabel = document.getElementById("Eenheid");
const feedbackContainer = document.getElementById("MetrischMeldingen"); let correctAnswer;
function showFeedback(message, type) {
    const feedback = document.createElement("div");
    feedback.className = `alert alert-${type} feedback-message`;
    feedback.setAttribute("role", "alert");
    feedback.textContent = message;
    feedbackContainer.appendChild(feedback);
    setTimeout(() => { feedback.classList.add("fade-out"); setTimeout(() => feedback.remove(), 500); }, 5000);
}
function generateQuestion() {
    const units = metricUnits[metricSelect.value];
    if (!units) {
        correctAnswer = undefined;
        [randomInput.value, randomUnitLabel.textContent, unitLabel.textContent, answerInput.value] = ["", "", "", ""];
        answerInput.disabled = true; return;
    }
    const power = metricSelect.value === "oppervlakte" ? 2 : metricSelect.value === "inhoud" ? 3 : 1;
    const source = Math.floor(Math.random() * units.length);
    let target = Math.floor(Math.random() * (units.length - 1));
    if (target >= source) target++;
    const value = Math.floor(Math.random() * 1000) + 1;
    correctAnswer = value * 10 ** ((source - target) * power);
    randomInput.value = value;
    randomUnitLabel.textContent = units[source]; unitLabel.textContent = units[target];
    answerInput.value = ""; answerInput.disabled = false; answerInput.focus();
}
function checkAnswer(event) {
    event.preventDefault();
    if (correctAnswer === undefined || answerInput.value === "") {
        showFeedback("Kies eerst een soort eenheid en vul daarna een antwoord in.", "danger");
        return;
    }
    const answer = Number(answerInput.value);
    const tolerance = Math.max(Math.abs(correctAnswer) * 1e-9, 1e-9);
    if (Number.isFinite(answer) && Math.abs(answer - correctAnswer) <= tolerance) {
        showFeedback("Goed gedaan!", "success"); generateQuestion();
    } else showFeedback("Helaas, dat antwoord is niet goed.", "danger");
}
if (metricSelect && form && randomInput && randomUnitLabel && answerInput && unitLabel && feedbackContainer) {
    metricSelect.addEventListener("change", generateQuestion); form.addEventListener("submit", checkAnswer);
    generateQuestion();
}
