const states = [
  "q0", "q1", "q2", "q3", "q4",
  "q5", "q6", "q7", "q8"
];

const labels = [
  "Idle",
  "Source",
  "Destination",
  "Fare",
  "Payment",
  "Verification",
  "Generation",
  "Complete",
  "Cancel"
];

export default function FSMDiagram({ activeState }) {

  return (
    <div className="info-card">

      <h3>🔄 Live FSM Diagram</h3>

      <div className="fsm-grid">

        {states.map((state, index) => (

          <div
            key={state}
            className={`fsm-node ${
              activeState === state ? "active" : ""
            } ${state === "q7" ? "final" : ""}`}
          >

            <b>{state}</b>

            <small>{labels[index]}</small>

          </div>

        ))}

      </div>

      <p>Active State: <b>{activeState}</b></p>

    </div>
  );
}