export default function TransactionHistory({ transactions }) {

  return (
    <section className="history-section">

      <h2>📋 Transaction History</h2>

      {transactions.length === 0 ? (

        <p>No previous transactions.</p>

      ) : (

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Fare</th>
                <th>Change</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>

              {transactions.map((item) => (

                <tr key={item.id}>

                  <td>{item.id}</td>
                  <td>{item.source.name}</td>
                  <td>{item.destination.name}</td>
                  <td>₹{item.fare}</td>
                  <td>₹{item.change}</td>
                  <td>{item.date}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>
  );
}