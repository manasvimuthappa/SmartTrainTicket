export function calculatePayment(fare, inserted) {
  return {
    remaining: Math.max(0, fare - inserted),
    change: Math.max(0, inserted - fare),
    success: inserted >= fare
  };
}
