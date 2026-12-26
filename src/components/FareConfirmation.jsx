import { stations } from "../data/stations";

export default function FareConfirmation({
  source,
  destination,
  fare,
  onChange,
  onConfirm,
  cancelTransaction
}) {
  return (
    <div className="panel">

      <h2>🧾 Journey Confirmation</h2>

      <div className="fare-box">

        <p>From: <b>{stations[source]?.name}</b></p>

        <p>To: <b>{stations[destination]?.name}</b></p>

        <p>Sections Travelled: <b>{destination - source}</b></p>

        <h1>₹{fare}</h1>

        <p>Total Journey Fare</p>

      </div>

      <label>Change Destination</label>

      <select
        value={destination}
        onChange={(e) => onChange(Number(e.target.value))}
      >

        {stations.slice(source + 1).map((station, index) => {

          const actualIndex = source + 1 + index;

          return (
            <option value={actualIndex} key={station.code}>
              {station.name}
            </option>
          );

        })}

      </select>

      <button className="primary-btn" onClick={onConfirm}>
        Confirm and Proceed →
      </button>

      <button className="cancel-btn" onClick={cancelTransaction}>
        Cancel Transaction
      </button>

    </div>
  );
}