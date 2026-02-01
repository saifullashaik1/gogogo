import SideBar from "./components/SideBar";
import HeaderTabs from "./components/HeaderTabs";
import PackageTabs from "./components/PackageTabs";
import SearchFilters from "./components/SearchFilters";
import RouteInfo from "./components/RouteInfo";
import FareSummary from "./components/FareSummary";
import FlightList from "./components/FlightList";

export default function App() {
  return (
    <div className="app">
      <SideBar />

      <div className="main-layout">
        <HeaderTabs />
        <PackageTabs />

        <div className="page-container">
          <SearchFilters />
          <RouteInfo />
          <FareSummary />
          <FlightList />
        </div>
      </div>
    </div>
  );
}
