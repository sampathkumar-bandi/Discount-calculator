document.addEventListener('DOMContentLoaded', () => {
  const priceInput = document.getElementById('price');
  const percentInput = document.getElementById('percent');
  const calcBtn = document.getElementById('calculate');
  const resetBtn = document.getElementById('reset');
  const result = document.getElementById('result');

  const fmt = (n) => Number(n).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2});

  function compute() {
    const price = parseFloat(priceInput.value);
    const percent = parseFloat(percentInput.value);

    if (Number.isNaN(price) || price < 0) {
      result.textContent = 'Please enter a valid original price.';
      return;
    }
    if (Number.isNaN(percent) || percent < 0) {
      result.textContent = 'Please enter a valid discount percentage.';
      return;
    }

    const saved = price * (percent / 100);
    const finalPrice = price - saved;

    result.innerHTML = `
      <div><strong>Original:</strong> $${fmt(price)}</div>
      <div><strong>Discount:</strong> ${fmt(percent)}%</div>
      <div><strong>Saved:</strong> $${fmt(saved)}</div>
      <div style="margin-top:8px"><strong>Final price:</strong> $${fmt(finalPrice)}</div>
    `;
  }

  calcBtn.addEventListener('click', (e) => { e.preventDefault(); compute(); });
  resetBtn.addEventListener('click', (e) => { e.preventDefault(); priceInput.value = ''; percentInput.value = ''; result.textContent = ''; priceInput.focus(); });

  [priceInput, percentInput].forEach(el => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); compute(); }}));
});