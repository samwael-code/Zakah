const amountInput = document.getElementById('amount');
const calcBtn = document.getElementById('calcBtn');
const result = document.getElementById('result');

calcBtn.addEventListener('click', function() {
  const amount = parseFloat(amountInput.value);
  
  if (isNaN(amount) || amount <= 0) {
    result.textContent = "من فضلك أدخل مبلغ صالح.";
    result.style.color = "red";
    return;
  }

  const zakat = amount * 0.025;
  result.style.color = "#2c3e50";
  result.textContent = `الزكاة الواجبة: ${zakat.toFixed(2)} جنيه مصري`;
});
