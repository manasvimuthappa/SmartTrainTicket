import { stations } from "../data/stations";

export default function StationSelection({
  onSelect,
  cancelTransaction,
  error
}) {
  return (
    <div className="panel">

      <h2>📍 Select Starting Station</h2>

      <p>Choose your boarding station.</p>

      <div className="station-grid">

        {stations.slice(0, -1).map((station, index) => (

          <button
            className="station-card"
            key={station.code}
            onClick={() => onSelect(index)}
          >
            <h3>{station.name}</h3>
            <small>{station.code}</small>
          </button>

        ))}

      </div>

      {error && <p className="error">{error}</p>}

      <button className="cancel-btn" onClick={cancelTransaction}>
        Cancel
      </button>

    </div>
  );
}