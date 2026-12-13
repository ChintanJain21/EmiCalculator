# EMI Calculator

A responsive React calculator for estimating a loan's equated monthly instalment (EMI), total interest, and total repayment. Results update as you edit the loan details and are displayed in Indian rupees.

## Features

- Calculates monthly EMI for a fixed annual interest rate and monthly reducing balance.
- Shows total interest and total repayment, with a principal-versus-interest breakdown.
- Validates the loan amount, interest rate, and tenure before showing an estimate.
- Handles a 0% interest rate.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The calculator starts with sample values: ₹25,00,000 principal, 8.5% annual interest, and a 20-year tenure.

## Loan details

- Loan amount: ₹1 to ₹10 crore
- Annual interest rate: 0% to 50%
- Loan tenure: 1 to 40 years

## Verify

```bash
npm test
npm run build
```

## Project structure

- `src/emi.js`: EMI calculation and input validation
- `src/components/LoanInputs.jsx`: loan input fields
- `src/components/LoanSummary.jsx`: estimate and repayment breakdown
- `src/App.jsx`: calculator state and page layout
- `test/emi.test.js`: calculation and validation tests