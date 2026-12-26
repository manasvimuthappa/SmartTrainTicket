export const transitions = {
  q0: { S: "q1" },
  q1: { A: "q2", C: "q8" },
  q2: { B: "q3", C: "q8" },
  q3: { F: "q4", C: "q8" },
  q4: { M: "q5", C: "q8" },
  q5: { I: "q4", P: "q6" },
  q6: { T: "q7" },
  q7: { N: "q0" },
  q8: { R: "q0" }
};

export const stateNames = {
  q0: "Idle / Welcome",
  q1: "Source Selection",
  q2: "Destination Selection",
  q3: "Fare Calculation",
  q4: "Payment",
  q5: "Payment Verification",
  q6: "Ticket Generation",
  q7: "Transaction Complete",
  q8: "Cancellation / Refund"
};

export const stateDescriptions = {
  q0: "Waiting for passenger to start.",
  q1: "Passenger selects starting station.",
  q2: "Passenger selects destination.",
  q3: "Calculating and displaying journey fare.",
  q4: "Waiting for payment.",
  q5: "Checking inserted payment.",
  q6: "Generating railway ticket.",
  q7: "Ticket successfully generated.",
  q8: "Cancelling transaction and processing refund."
};

export function getNextState(current, input) {
  return transitions[current]?.[input] || null;
}