import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateLoan, validateInputs } from '../src/emi.js';

test('calculates the expected EMI for a fixed-rate loan', () => {
  const result = calculateLoan(1_000_000, 8.5, 20);

  assert.ok(Math.abs(result.emi - 8_678.23) < 0.01);
  assert.equal(result.months, 240);
  assert.ok(result.totalInterest > 0);
});

test('handles a zero-interest loan without division errors', () => {
  const result = calculateLoan(120_000, 0, 10);

  assert.equal(result.emi, 1_000);
  assert.equal(result.totalInterest, 0);
  assert.equal(result.totalPayment, 120_000);
});

test('rejects values outside the calculator limits', () => {
  assert.deepEqual(validateInputs('0', '51', '0'), {
    amount: 'Enter an amount between ₹1 and ₹10 crore.',
    rate: 'Enter a rate from 0% to 50%.',
    years: 'Enter a whole number from 1 to 40 years.',
  });
});