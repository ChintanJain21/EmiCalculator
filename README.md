# EMI Calculator

A small React calculator for estimating monthly loan payments, total interest, and total repayment using a fixed annual rate and monthly reducing balance.

## Run locally

```bash
npm install
npm run dev
```

Enter a loan amount from ₹1 to ₹10 crore, an annual rate from 0% to 50%, and a whole-number tenure from 1 to 40 years. The estimate updates as you type.

## Verify

```bash
npm test
npm run build
```

The EMI calculation is in `src/emi.js`; the calculator UI is in `src/App.jsx`.