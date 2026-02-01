import FlightCard from "./components/assets/FlightCard";

const flights = [
  {
    airline: "IndiGo",
    route: "HYD → DXB",
    time: "10:30 - 14:00",
    price: 32000
  },
  {
    airline: "Air India",
    route: "HYD → DXB",
    time: "18:00 - 21:30",
    price: 36000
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
