export default function SearchFilters() {
  return (
    <div className="search-grid">
      <input placeholder="Destination City" />
      <input type="date" />
      <select>
        <option>No. of Passengers</option>
        <option>2 Adults, 2 Children</option>
      </select>
      <button className="search-btn">🔍</button>
    </div>
  );
}
