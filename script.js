const robocze = document.getElementById("robocze");
const dni = document.getElementById("dni");
const button = document.getElementById("submit");
const data = document.getElementById("data");
const data2 = document.getElementById("data2");

function calculate(start, end){
  const specialDates = ["2024-01-01", "2024-04-01", "2024-05-01", "2024-05-03", "2024-05-30", "2024-08-15", "2024-11-01", "2024-11-11", "2024-12-25", "2024-12-26", "2025-01-01", "2025-01-06", "2025-04-21", "2025-05-01", "2025-06-19", "2025-08-15"]
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diffTime = endDate - startDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  dni.textContent = `Dni kalendarzowe: ${diffDays}`;
  let weekendCount = 0;
  let specialCount = 0;
  const specialSet = new Set(specialDates.map(d => new Date(d).toISOString().split('T')[0]));
  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    const day = currentDate.getDay();
    if (day === 0 || day === 6) {
      weekendCount++;
    }
    const dateStr = currentDate.toISOString().split('T')[0];
    if (specialSet.has(dateStr)) {
      specialCount++;
    }
    currentDate.setDate(currentDate.getDate() + 1);
  }
  robocze.textContent = `Dni robocze: ${diffDays-weekendCount-specialCount}`;
  dni.textContent = `Dni kalendarzowe: ${diffDays}`;
}

button.addEventListener("click", () => {
  calculate(data.value, data2.value);
  data.focus(); // po kliknięciu wraca fokus do pierwszego pola
});

// ENTER w pierwszym polu -> focus w drugim
data.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault(); // zapobiega domyślnemu działaniu Enter
    data2.focus();
  }
});

// ENTER w drugim polu -> kliknięcie przycisku
data2.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    button.click();
  }
});