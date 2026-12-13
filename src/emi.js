export function calculateLoan(principal, annualRate, tenureYears) {
  const months = tenureYears * 12;
  const monthlyRate = annualRate / 1200;
  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * ((1 + monthlyRate) ** months)
      / (((1 + monthlyRate) ** months) - 1);
  const totalPayment = emi * months;

  return {
    emi,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - principal),
    months,
  };
}

export function validateInputs(amount, rate, years) {
  const principal = Number(amount);
  const annualRate = Number(rate);
  const tenureYears = Number(years);

  return {
    amount: amount === '' || !Number.isFinite(principal) || principal <= 0 || principal > 100_000_000
      ? 'Enter an amount between ₹1 and ₹10 crore.'
      : '',
    rate: rate === '' || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 50
      ? 'Enter a rate from 0% to 50%.'
      : '',
    years: years === '' || !Number.isInteger(tenureYears) || tenureYears < 1 || tenureYears > 40
      ? 'Enter a whole number from 1 to 40 years.'
      : '',
  };
}