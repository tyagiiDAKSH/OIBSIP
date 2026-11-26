const form = document.getElementById('converter-form');
const tempInput = document.getElementById('temp-input');
const unitSelect = document.getElementById('unit-select');
const errorMsg = document.getElementById('error-msg');
const resultsArea = document.getElementById('results-area');
const resetBtn = document.getElementById('reset-btn');

const resC = document.getElementById('res-c');
const resF = document.getElementById('res-f');
const resK = document.getElementById('res-k');

// Absolute zero limits per unit
const ABSOLUTE_ZERO = {
  C: -273.15,
  F: -459.67,
  K: 0
};

function formatTemp(value, unit) {
  const rounded = Number(value.toFixed(2));
  return unit === 'K' ? `${rounded} K` : `${rounded} °${unit}`;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const rawValue = tempInput.value.trim();
  const unit = unitSelect.value;

  // Validate non-empty and numeric input
  if (rawValue === '' || isNaN(Number(rawValue))) {
    errorMsg.textContent = 'Please enter a valid numeric temperature value.';
    resultsArea.classList.add('hidden');
    return;
  }

  const inputValue = parseFloat(rawValue);

  // Validate absolute zero threshold
  if (inputValue < ABSOLUTE_ZERO[unit]) {
    const limitText =
      unit === 'C' ? '-273.15 °C' : unit === 'F' ? '-459.67 °F' : '0 K';
    errorMsg.textContent = `Temperature cannot be below absolute zero (${limitText}).`;
    resultsArea.classList.add('hidden');
    return;
  }

  errorMsg.textContent = '';

  let celsius, fahrenheit, kelvin;

  if (unit === 'C') {
    celsius = inputValue;
    fahrenheit = (inputValue * 9) / 5 + 32;
    kelvin = inputValue + 273.15;
  } else if (unit === 'F') {
    celsius = ((inputValue - 32) * 5) / 9;
    fahrenheit = inputValue;
    kelvin = celsius + 273.15;
  } else {
    kelvin = inputValue;
    celsius = inputValue - 273.15;
    fahrenheit = (celsius * 9) / 5 + 32;
  }

  resC.textContent = formatTemp(celsius, 'C');
  resF.textContent = formatTemp(fahrenheit, 'F');
  resK.textContent = formatTemp(kelvin, 'K');

  resultsArea.classList.remove('hidden');
});

resetBtn.addEventListener('click', function () {
  tempInput.value = '';
  unitSelect.value = 'C';
  errorMsg.textContent = '';
  resultsArea.classList.add('hidden');
  tempInput.focus();
});