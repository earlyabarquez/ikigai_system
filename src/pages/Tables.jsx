import React, { useState } from "react";
import "./Tables.css";

const Tables = () => {
  const [activeStatusFilter, setActiveStatusFilter] = useState("All");
  const [activeLocationFilter, setActiveLocationFilter] = useState("All");
  const [viewMode, setViewMode] = useState("all"); // "all" or "by-location"

  // Sample table data with locations/designations
  const tablesData = [
    { id: 1, number: "T1", seats: 4, status: "Vacant", location: "Al Fresco" },
    { id: 2, number: "T2", seats: 4, status: "Occupied", location: "Al Fresco" },
    { id: 3, number: "T3", seats: 2, status: "Reserved", location: "Al Fresco" },
    { id: 4, number: "T4", seats: 6, status: "Vacant", location: "Al Fresco"},
    { id: 5, number: "T5", seats: 4, status: "Reserved", location: "Al Fresco" },
    { id: 6, number: "T6", seats: 8, status: "Occupied", location: "Kokoro" },
    { id: 7, number: "T7", seats: 4, status: "Vacant", location: "Outside Hanami" },
    { id: 8, number: "T1", seats: 2, status: "Occupied", location: "Hanami" },
    { id: 9, number: "T2", seats: 4, status: "Reserved", location: "Hanami" },
    { id: 10, number: "T3", seats: 6, status: "Vacant", location: "Hanami" },
    { id: 11, number: "T11", seats: 2, status: "Occupied", location: "Side Dining" },
    { id: 12, number: "T12", seats: 4, status: "Vacant", location: "Center Dining" },
    { id: 13, number: "T13", seats: 4, status: "Reserved", location: "Zen" },
    { id: 14, number: "T1", seats: 2, status: "Vacant", location: "Garden Umbrella" },
    { id: 15, number: "T2", seats: 2, status: "Occupied", location: "Garden Umbrella" },
    { id: 16, number: "T3", seats: 2, status: "Reserved", location: "Garden Umbrella" },
  ];

  // Filter by both status and location
  const filteredTables = tablesData.filter((table) => {
    const statusMatch = activeStatusFilter === "All" || table.status === activeStatusFilter;
    const locationMatch = activeLocationFilter === "All" || table.location === activeLocationFilter;
    return statusMatch && locationMatch;
  });

  // Group tables by location
  const tablesByLocation = filteredTables.reduce((acc, table) => {
    if (!acc[table.location]) {
      acc[table.location] = [];
    }
    acc[table.location].push(table);
    return acc;
  }, {});

  // Count tables by status
  const getStatusCount = (status) => {
    if (status === "All") {
      return tablesData.length;
    }
    return tablesData.filter((table) => table.status === status).length;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Vacant":
        return "#10b981";
      case "Occupied":
        return "#ef4444";
      case "Reserved":
        return "#f59e0b";
      default:
        return "#888";
    }
  };

  const renderChairs = (seats) => {
    const chairs = [];
    const positions = [
      { top: "-15px", left: "50%", transform: "translateX(-50%)" },
      { bottom: "-15px", left: "50%", transform: "translateX(-50%)" },
      { top: "50%", left: "-15px", transform: "translateY(-50%)" },
      { top: "50%", right: "-15px", transform: "translateY(-50%)" },
      { top: "10px", left: "-15px" },
      { top: "10px", right: "-15px" },
      { bottom: "10px", left: "-15px" },
      { bottom: "10px", right: "-15px" },
    ];

    for (let i = 0; i < seats && i < 8; i++) {
      chairs.push(
        <div
          key={i}
          className="chair"
          style={positions[i]}
        />
      );
    }
    return chairs;
  };

  const renderTableCard = (table) => (
    <div key={table.id} className="table-card">
      <div
        className="table-top"
        style={{ borderColor: getStatusColor(table.status) }}
      >
        <div className="table-location-badge">{table.location}</div>
        <div className="table-number">{table.number}</div>
        <div className="table-seats">{table.seats} seats</div>
        {renderChairs(table.seats)}
      </div>
      <div
        className="table-status"
        style={{ backgroundColor: getStatusColor(table.status) }}
      >
        {table.status}
      </div>
    </div>
  );

  return (
    <div className="tables-wrapper">
      <div className="tables-header">
        <h2>Tables</h2>
        <div className="view-toggle">
          <button
            className={viewMode === "all" ? "active" : ""}
            onClick={() => setViewMode("all")}
          >
            View All
          </button>
          <button
            className={viewMode === "by-location" ? "active" : ""}
            onClick={() => setViewMode("by-location")}
          >
            Group by Location
          </button>
        </div>
      </div>

      <div className="filters-container">
        {/* Table Location/Designation Filter */}
        <div className="filter-group">
          <h3>Table Location</h3>
          <div className="filter-buttons">
            {/*All*/}
            <button
              className={activeLocationFilter === "All" ? "active" : ""}
              onClick={() => setActiveLocationFilter("All")}
            >
              All
            </button>

            {/*Al Fresco*/}
            <button
              className={activeLocationFilter === "Al Fresco" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Al Fresco")}
            >
              Al Fresco
            </button>

            {/*Kokoro*/}
            <button
              className={activeLocationFilter === "Kokoro" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Kokoro")}
            >
              Kokoro
            </button>

            {/*Outside Hanami*/}
            <button
              className={activeLocationFilter === "Outside Hanami" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Outside Hanami")}
            >
              Outside Hanami
            </button>

            {/*Hanami*/} 
            <button
              className={activeLocationFilter === "Hanami" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Hanami")}
            >
              Hanami
            </button>

            {/*Side Dining*/}
            <button
              className={activeLocationFilter === "Side Dining" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Side Dining")}
            >
              Side Dining
            </button>

            {/*Center Dining*/}
            <button
              className={activeLocationFilter === "Center Dining" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Center Dining")}
            >
              Center Dining
            </button>

            {/*Zen*/}
            <button
              className={activeLocationFilter === "Zen" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Zen")}
            >
              Zen
            </button>

            {/*Garden Umbrella*/}
            <button
              className={activeLocationFilter === "Garden Umbrella" ? "active" : ""}
              onClick={() => setActiveLocationFilter("Garden Umbrella")}
            >
              Garden Umbrella
            </button>
          </div>
        </div>

        {/* Status Filter */}
        <div className="filter-group">
          <h3>Status</h3>
          <div className="filter-buttons">
            <button
              className={activeStatusFilter === "All" ? "active" : ""}
              onClick={() => setActiveStatusFilter("All")}
            >
              All <span className="badge badge-all">{getStatusCount("All")}</span>
            </button>
            <button
              className={activeStatusFilter === "Vacant" ? "active" : ""}
              onClick={() => setActiveStatusFilter("Vacant")}
            >
              Vacant <span className="badge badge-vacant">{getStatusCount("Vacant")}</span>
            </button>
            <button
              className={activeStatusFilter === "Occupied" ? "active" : ""}
              onClick={() => setActiveStatusFilter("Occupied")}
            >
              Occupied <span className="badge badge-occupied">{getStatusCount("Occupied")}</span>
            </button>
            <button
              className={activeStatusFilter === "Reserved" ? "active" : ""}
              onClick={() => setActiveStatusFilter("Reserved")}
            >
              Reserved <span className="badge badge-reserved">{getStatusCount("Reserved")}</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === "all" ? (
        <div className="tables-grid">
          {filteredTables.map((table) => renderTableCard(table))}
        </div>
      ) : (
        <div className="tables-by-location">
          {Object.entries(tablesByLocation).map(([location, tables]) => (
            <div key={location} className="location-section">
              <div className="location-header">
                <h2>{location}</h2>
                <span className="table-count">{tables.length} tables</span>
              </div>
              <div className="tables-grid">
                {tables.map((table) => renderTableCard(table))}
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredTables.length === 0 && (
        <div className="no-results">
          <p>No tables found matching the selected filters.</p>
        </div>
      )}
    </div>
  );
};

export default Tables;