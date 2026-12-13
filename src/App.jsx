import { useState } from 'react';
import { calculateLoan, validateInputs } from './emi.js';
import LoanInputs from './components/LoanInputs.jsx';
import LoanSummary from './components/LoanSummary.jsx';

export default function App() {
  const [amount, setAmount] = useState('2500000');
  const [rate, setRate] = useState('8.5');
  const [years, setYears] = useState('20');
  const errors = validateInputs(amount, rate, years);
  const isValid = Object.values(errors).every((error) => !error);
  const result = isValid ? calculateLoan(Number(amount), Number(rate), Number(years)) : null;
  const principalShare = result ? (Number(amount) / result.totalPayment) * 100 : 0;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Monthly, made clear home">
          <span className="wordmark-mark" aria-hidden="true">M</span>
          <span>monthly<span className="wordmark-period">.</span></span>
        </a>
        <span className="topbar-note">A clearer way to borrow</span>
      </header>

      <section className="intro" id="home">
        <p className="eyebrow"><span className="eyebrow-line" /> LOAN PLANNER</p>
        <h1>Make room<br />for <em>what&apos;s next.</em></h1>
        <p className="intro-copy">A few numbers can make the big picture feel a lot clearer.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <LoanInputs
          amount={amount}
          rate={rate}
          years={years}
          errors={errors}
          onAmountChange={setAmount}
          onRateChange={setRate}
          onYearsChange={setYears}
        />
        <LoanSummary result={result} principal={Number(amount)} />
      </section>

      <footer className="page-footer">
        <span>Simple math. A little more clarity.</span>
        <span>EMI = Equated Monthly Instalment</span>
      </footer>
    </main>
  );
}