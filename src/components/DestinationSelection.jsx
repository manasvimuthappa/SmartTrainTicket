import { stations } from "../data/stations";

export default function DestinationSelection({
  source,
  onSelect,
  cancelTransaction
}) {
  return (
    <div className="panel">

      <h2>🎯 Select Destination</h2>

      <p>Starting from: {stations[source]?.name}</p>

      <div className="station-grid">

        {stations.slice(source + 1).map((station, index) => {

          const actualIndex = source + 1 + index;

          return (

            <button
              className="station-card"
              key={station.code}
              onClick={() => onSelect(actualIndex)}
            >

              <h3>{station.name}</h3>
              <small>{station.code}</small>

            </button>

          );

        })}

      </div>

      <button className="cancel-btn" onClick={cancelTransaction}>
        Cancel Transaction
      </button>

    </div>
  );
}