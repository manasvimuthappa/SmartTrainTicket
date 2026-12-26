export default function Ticket({ ticket, onNew }) {

  if (!ticket) return null;

  return (
    <div className="panel">

      <div className="ticket" id="print-ticket">

        <h2>🚆 SMART RAIL</h2>

        <h3>RAILWAY TRAVEL TICKET</h3>

        <hr />

        <p><b>Ticket ID:</b> {ticket.id}</p>

        <p><b>From:</b> {ticket.source.name}</p>

        <p><b>To:</b> {ticket.destination.name}</p>

        <p><b>Route:</b></p>

        <div className="route-list">

          {ticket.route.map(station => (
            <span key={station.code}>
              {station.name} →
            </span>
          ))}

        </div>

        <hr />

        <p>Fare: ₹{ticket.fare}</p>

        <p>Amount Paid: ₹{ticket.inserted}</p>

        <p>Change Returned: ₹{ticket.change}</p>

        <p>Date: {ticket.date}</p>

        <h3>✅ TICKET CONFIRMED</h3>

      </div>

      <button
        className="primary-btn"
        onClick={() => window.print()}
      >
        🖨 Print Ticket
      </button>

      <button className="secondary-btn" onClick={onNew}>
        New Transaction
      </button>

    </div>
  );
}