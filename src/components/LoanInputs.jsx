function Field({ id, label, value, onChange, suffix, error, min, max, step = 'any' }) {
  return (
    <div className={`field${error ? ' field-invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        {id === 'amount' && <span className="input-prefix" aria-hidden="true">₹</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-hint`}
        />
        {suffix && <span className="input-suffix" aria-hidden="true">{suffix}</span>}
      </div>
      <p className={`field-hint${error ? ' field-error' : ''}`} id={`${id}-hint`}>
        {error || (id === 'amount' ? 'Between ₹1 and ₹10 crore' : id === 'rate' ? 'Annual interest rate' : 'Repayment period')}
      </p>
    </div>
  );
}

export default function LoanInputs({ amount, rate, years, errors, onAmountChange, onRateChange, onYearsChange }) {
  return (
    <div className="inputs-panel">
      <div className="section-heading">
        <div>
          <p className="section-kicker">YOUR LOAN</p>
          <h2>Set the numbers</h2>
        </div>
        <span className="step-mark" aria-hidden="true">01 <span>/ 02</span></span>
      </div>

      <div className="fields">
        <Field
          id="amount"
          label="Loan amount"
          value={amount}
          onChange={onAmountChange}
          error={errors.amount}
          min="1"
          max="100000000"
          step="10000"
        />
        <div className="field-row">
          <Field
            id="rate"
            label="Interest rate"
            value={rate}
            onChange={onRateChange}
            suffix="% p.a."
            error={errors.rate}
            min="0"
            max="50"
            step="0.05"
          />
          <Field
            id="years"
            label="Loan tenure"
            value={years}
            onChange={onYearsChange}
            suffix="years"
            error={errors.years}
            min="1"
            max="40"
            step="1"
          />
        </div>
      </div>

      <p className="assumption"><span aria-hidden="true">i</span> Fixed rate, monthly reducing balance</p>
    </div>
  );
}