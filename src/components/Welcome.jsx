export default function Welcome({ onStart }) {
  return (
    <div className="welcome panel">

      <div className="train-icon">🚆</div>

      <h1>Welcome to SmartRail</h1>

      <p>
        Select your journey to generate your railway ticket.
      </p>

      <button className="primary-btn" onClick={onStart}>
        START JOURNEY →
      </button>

    </div>
  );
}