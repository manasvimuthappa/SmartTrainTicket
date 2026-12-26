export default function Payment({
  fare,
  inserted,
  payment,
  onInsert,
  cancelTransaction
}) {

  return (
    <div className="panel">

      <h2>💳 Payment Counter</h2>

      <div className="payment-info">

        <h3>Required Fare: ₹{fare}</h3>

        <h3>Amount Inserted: ₹{inserted}</h3>

        <h3>
          Remaining: ₹{payment.remaining}
        </h3>

        <h3>
          Change: ₹{payment.change}
        </h3>

      </div>

      <h3>Insert Currency</h3>

      <div className="money-buttons">

        {[5, 10, 20].map(amount => (

          <button
            key={amount}
            className="money-btn"
            disabled={payment.success}
            onClick={() => onInsert(amount)}
          >
            ₹{amount}
          </button>

        ))}

      </div>

      <div className="progress">

        <div
          className="progress-bar"
          style={{
            width: `${Math.min((inserted / fare) * 100, 100)}%`
          }}
        />

      </div>

      <p>
        {payment.success
          ? "Payment completed successfully!"
          : `₹${payment.remaining} more required.`}
      </p>

      <button className="cancel-btn" onClick={cancelTransaction}>
        Cancel and Refund
      </button>

    </div>
  );
}