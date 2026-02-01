export default function FlightCard({ flight }) {
  return (
    <div className="flight-card">
      <h4>{flight.airline}</h4>

      <div className="flight-time">
        <span>{flight.departure}</span>
        <span>→</span>
        <span>{flight.arrival}</span>
      </div>

      <p className="duration">{flight.duration}</p>

      <strong className="price">₹{flight.price}</strong>

      <div className="rules">
        <span>7kg Hand Bag</span>
        <span>Refundable</span>
      </div>
    </div>
  );
}
