export default function SearchFilters() {
  return (
    <div className="filters">
      <input placeholder="Destination" />
      <input type="date" />
      <select>
        <option>Passengers</option>
        <option>1 Adult</option>
        <option>2 Adults</option>
      </select>
      <select>
        <option>Hotel</option>
        <option>3 Star</option>
        <option>4 Star</option>
        <option>5 Star</option>
      </select>
      <button className="search-btn">Search</button>
    </div>
  );
}
