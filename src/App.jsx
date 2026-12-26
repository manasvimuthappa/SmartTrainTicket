import { useState, useEffect } from "react";

import Welcome from "./components/Welcome";
import StationSelection from "./components/StationSelection";
import DestinationSelection from "./components/DestinationSelection";
import FareConfirmation from "./components/FareConfirmation";
import Payment from "./components/Payment";
import Ticket from "./components/Ticket";
import FSMDiagram from "./components/FSMDiagram";
import TransactionHistory from "./components/TransactionHistory";

import { stations } from "./data/stations";

import { calculateFare, getRoute } from "./logic/fareCalculator";
import { calculatePayment } from "./logic/payment";

import {
  getNextState,
  stateNames,
  stateDescriptions
} from "./logic/fsm";

import "./App.css";

function App() {

  const [state, setState] = useState("q0");

  const [source, setSource] = useState(null);
  const [destination, setDestination] = useState(null);

  const [inserted, setInserted] = useState(0);
  const [fare, setFare] = useState(0);

  const [ticket, setTicket] = useState(null);

  const [history, setHistory] = useState([]);

  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch {
      return [];
    }
  });

  const [message, setMessage] = useState("");
  const [lastRefund, setLastRefund] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // FSM transition function
  function move(input) {

    const next = getNextState(state, input);

    if (!next) {
      setError("Invalid operation for current FSM state.");
      return false;
    }

    setHistory(prev => [
      ...prev,
      {
        from: state,
        input,
        to: next
      }
    ]);

    setState(next);
    setError("");

    return true;
  }

  // Start machine
  function startMachine() {

    setSource(null);
    setDestination(null);
    setFare(0);
    setInserted(0);
    setTicket(null);
    setMessage("");
    setLastRefund(0);

    move("S");
  }

  // Select source
  function selectSource(index) {

    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= stations.length - 1
    ) {
      setError("Please select a valid starting station.");
      return;
    }

    if (move("A")) {
      setSource(index);
      setDestination(null);
      setFare(0);
    }
  }

  // Select destination
  function selectDestination(index) {

    if (
      source === null ||
      !Number.isInteger(index) ||
      index <= source ||
      index >= stations.length
    ) {
      setError("Please select a destination after your starting station.");
      return;
    }

    if (move("B")) {
      setDestination(index);
      setFare(calculateFare(source, index));
    }
  }

  // Change destination and recalculate fare
  function changeDestination(index) {

    if (
      source === null ||
      !Number.isInteger(index) ||
      index <= source ||
      index >= stations.length
    ) {
      setError("Invalid destination.");
      return;
    }

    setDestination(index);
    setFare(calculateFare(source, index));
    setError("");
    setMessage("");
  }

  // Confirm fare
  function confirmFare() {

    if (source === null || destination === null) {
      setError("Please select your journey first.");
      return;
    }

    const calculatedFare = calculateFare(source, destination);

    if (calculatedFare <= 0) {
      setError("Invalid fare.");
      return;
    }

    setFare(calculatedFare);
    move("F");
  }

  // Insert money - handles multiple denominations correctly
  function insertMoney(amount) {

    if (![5, 10, 20].includes(amount)) {
      setError("Invalid denomination.");
      return;
    }

    if (state !== "q4") {
      setError("Payment is not currently allowed.");
      return;
    }

    const newAmount = inserted + amount;

    const successful = newAmount >= fare;

    // First transition: q4 -> q5
    const verificationState = getNextState("q4", "M");

    if (!verificationState) {
      setError("Invalid payment transition.");
      return;
    }

    // Second transition:
    // q5 -> q4 if insufficient
    // q5 -> q6 if payment successful
    const nextState = getNextState(
      verificationState,
      successful ? "P" : "I"
    );

    if (!nextState) {
      setError("Payment verification failed.");
      return;
    }

    // Record both transitions together
    setHistory(prev => [
      ...prev,
      {
        from: "q4",
        input: "M",
        to: "q5"
      },
      {
        from: "q5",
        input: successful ? "P" : "I",
        to: nextState
      }
    ]);

    setState(nextState);
    setInserted(newAmount);
    setError("");

    if (successful) {

      setMessage(
        newAmount > fare
          ? `Payment successful! ₹${newAmount - fare} change will be returned.`
          : "Exact payment received! You can generate your ticket."
      );

    } else {

      setMessage(
        `Payment insufficient. ₹${fare - newAmount} remaining.`
      );

    }
  }

  // Generate ticket
  function generateTicket() {

    if (state !== "q6" || inserted < fare) {
      setError("Complete payment before generating your ticket.");
      return;
    }

    const newTicket = {
      id: "ST" + Date.now(),
      source: stations[source],
      destination: stations[destination],
      route: getRoute(source, destination),
      fare,
      inserted,
      change: inserted - fare,
      date: new Date().toLocaleString()
    };

    setTicket(newTicket);

    setTransactions(prev => [
      newTicket,
      ...prev
    ]);

    move("T");
    setMessage("");
  }

  // Cancel transaction
  function cancelTransaction() {

    if (!["q1", "q2", "q3", "q4"].includes(state)) {
      setError("Cancellation is not available now.");
      return;
    }

    const refund = inserted;

    const next = getNextState(state, "C");

    if (!next) {
      setError("Cancellation failed.");
      return;
    }

    setHistory(prev => [
      ...prev,
      {
        from: state,
        input: "C",
        to: next
      }
    ]);

    setState(next);

    setLastRefund(refund);

    setMessage(
      `Transaction cancelled. ₹${refund} refunded successfully.`
    );

    setSource(null);
    setDestination(null);
    setFare(0);
    setInserted(0);
    setTicket(null);
    setError("");
  }

  // Complete refund and return to welcome
  function finishRefund() {

    if (state !== "q8") return;

    const next = getNextState("q8", "R");

    if (!next) return;

    setHistory(prev => [
      ...prev,
      {
        from: "q8",
        input: "R",
        to: next
      }
    ]);

    setState(next);
    setMessage("");
    setLastRefund(0);
  }

  // Start new transaction
  function newTransaction() {

    if (state !== "q7") return;

    setSource(null);
    setDestination(null);
    setFare(0);
    setInserted(0);
    setTicket(null);
    setMessage("");
    setLastRefund(0);
    setError("");

    move("N");
  }

  // Reset demo
  function resetDemo() {

    setState("q0");

    setSource(null);
    setDestination(null);

    setFare(0);
    setInserted(0);

    setTicket(null);

    setHistory([]);

    setMessage("");
    setLastRefund(0);
    setError("");
  }

  const payment = calculatePayment(fare, inserted);

  const commonProps = {
    source,
    destination,
    fare,
    inserted,
    error,
    cancelTransaction
  };

  return (

    <div className="app">

      <header className="header">

        <div>
          <h1>🚆 SmartRail</h1>
          <p>Smart Train Ticket Vending Machine</p>
        </div>

        <div className="header-tag">
          FINITE AUTOMATA PROJECT
        </div>

      </header>

      <main className="main-container">

        <section className="machine">

          {state === "q0" && (
            <Welcome onStart={startMachine} />
          )}

          {state === "q1" && (
            <StationSelection
              {...commonProps}
              onSelect={selectSource}
            />
          )}

          {state === "q2" && (
            <DestinationSelection
              {...commonProps}
              onSelect={selectDestination}
            />
          )}

          {state === "q3" && (
            <FareConfirmation
              {...commonProps}
              onChange={changeDestination}
              onConfirm={confirmFare}
            />
          )}

          {state === "q4" && (
            <Payment
              {...commonProps}
              payment={payment}
              onInsert={insertMoney}
            />
          )}

          {state === "q6" && (

            <div className="panel">

              <h2>🎫 Payment Successful</h2>

              <p>Payment verified successfully.</p>

              <p>
                Change Returned: ₹{payment.change}
              </p>

              <button
                className="primary-btn"
                onClick={generateTicket}
              >
                Generate Ticket
              </button>

            </div>

          )}

          {state === "q7" && (
            <Ticket
              ticket={ticket}
              onNew={newTransaction}
            />
          )}

          {state === "q8" && (

            <div className="panel">

              <h2>❌ Transaction Cancelled</h2>

              <h1 className="success">
                ₹{lastRefund} Refunded
              </h1>

              <p>Your inserted amount has been refunded.</p>

              <button
                className="primary-btn"
                onClick={finishRefund}
              >
                Return to Welcome
              </button>

            </div>

          )}

          {error && (
            <p className="error">{error}</p>
          )}

          {message && (
            <p className="message">{message}</p>
          )}

        </section>

        <aside className="sidebar">

          <div className="info-card">

            <h3>⚙ Current FSM State</h3>

            <div className="current-state">
              {state}
            </div>

            <h4>{stateNames[state]}</h4>

            <p>{stateDescriptions[state]}</p>

          </div>

          <FSMDiagram activeState={state} />

          <div className="info-card">

            <h3>Transaction Progress</h3>

            <p>Required Fare: ₹{fare}</p>

            <p>Amount Inserted: ₹{inserted}</p>

            <p>Remaining: ₹{payment.remaining}</p>

            <p>Change: ₹{payment.change}</p>

          </div>

          <button
            className="secondary-btn"
            onClick={resetDemo}
          >
            Reset Demo
          </button>

        </aside>

      </main>

      <section className="history-section">

        <h2>FSM Transition History</h2>

        {history.length === 0 ? (

          <p>No transitions yet.</p>

        ) : (

          history.map((item, index) => (

            <div className="history-item" key={index}>

              <span>{item.from}</span>

              <span> → {item.input} → </span>

              <span>{item.to}</span>

            </div>

          ))

        )}

      </section>

      <TransactionHistory
        transactions={transactions}
      />

      <footer>

        Smart Train Ticket Vending Machine |
        Finite Automata Project

      </footer>

    </div>

  );

}

export default App;