export default function SideBar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">gogaga</h2>

      <nav>
        <p className="nav-section">MENU</p>
        <a className="active">Dashboard</a>
        <a>Leads</a>
        <a>Itineraries</a>
        <a>Reports</a>

        <p className="nav-section">USER CONTROL</p>
        <a>User Settings</a>
        <a>Masters</a>

        <p className="nav-section">MISC</p>
        <a>Support</a>
      </nav>
    </aside>
  );
}
