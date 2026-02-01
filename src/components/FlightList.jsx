import FlightCard from "./FlightCard";

const flights = [
  {
    airline: "Air India",
    departure: "11:30",
    arrival: "18:55",
    duration: "7h 25m",
    price: "105,300"
  },
  {
    airline: "IndiGo",
    departure: "20:50",
    arrival: "06:20",
    duration: "9h 30m",
    price: "13,300"
  }
];

export default function FlightList() {
  return (
    <div className="flight-list">
      {flights.map((f, i) => (
        <FlightCard key={i} flight={f} />
      ))}
    </div>
  );
}
