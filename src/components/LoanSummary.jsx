const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export default function LoanSummary({ result, principal }) {
  const principalShare = result ? (principal / result.totalPayment) * 100 : 0;

  return (
    <div className="result-panel" aria-live="polite" aria-atomic="true">
      <div className="result-topline">
        <div>
          <p className="section-kicker result-kicker">YOUR ESTIMATE</p>
          <h2>Monthly EMI</h2>
        </div>
        <span className="result-spark" aria-hidden="true">↗</span>
      </div>

      {result ? (
        <>
          <p className="emi-value">{currency.format(result.emi)}<span>/mo</span></p>
          <div className="result-divider" />
          <div className="interest-row">
            <span>Total interest</span>
            <strong>{currency.format(result.totalInterest)}</strong>
          </div>
          <div className="interest-row total-row">
            <span>Total repayment</span>
            <strong>{currency.format(result.totalPayment)}</strong>
          </div>
          <div className="breakdown" aria-label={`Principal ${principalShare.toFixed(0)} percent, interest ${(100 - principalShare).toFixed(0)} percent`}>
            <div className="breakdown-track">
              <span className="principal-bar" style={{ width: `${principalShare}%` }} />
            </div>
            <div className="breakdown-labels">
              <span><i className="dot principal-dot" /> Principal</span>
              <span><i className="dot interest-dot" /> Interest</span>
            </div>
          </div>
        </>
      ) : (
        <div className="empty-result">
          <span className="empty-icon" aria-hidden="true">—</span>
          <p>Check the highlighted values to see your estimate.</p>
        </div>
      )}
      <p className="disclaimer">This estimate is for planning only. Your lender may calculate fees and terms differently.</p>
    </div>
  );
}