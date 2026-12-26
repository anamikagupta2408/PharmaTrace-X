import { useState, useEffect } from "react";

import {
  Activity,
  ArrowUpRight,
  Bell,
  Boxes,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  FlaskConical,
  LayoutDashboard,
  MapPin,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { getAllMedicines } from "./services/medicineService";

import MedicineRegistry from "./pages/MedicineRegistry";
import BatchVerification from "./pages/BatchVerification";
import SupplyChain from "./pages/SupplyChain";

import "./App.css";


function App() {
  const [activePage, setActivePage] = useState("Overview");

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Read batch ID from the QR verification URL
  const verifyBatchId = new URLSearchParams(
    window.location.search
  ).get("verify");


  // Fetch medicine records from FastAPI
  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const data = await getAllMedicines();

        setMedicines(data.medicines || []);
        setError("");
      } catch (err) {
        console.error("Error fetching medicines:", err);
        setError("Unable to connect to medicine database.");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);


  // If URL contains a verification ID, show verification page
  if (verifyBatchId !== null) {
    return <BatchVerification batchId={verifyBatchId} />;
  }


  // Sidebar navigation
  const navigationItems = [
    {
      name: "Overview",
      icon: LayoutDashboard,
    },
    {
      name: "Medicine Registry",
      icon: Boxes,
    },
    {
      name: "Batch Verification",
      icon: ScanLine,
    },
    {
      name: "Supply Chain",
      icon: Truck,
    },
    {
      name: "Safety Intelligence",
      icon: ShieldCheck,
    },
  ];


  // Dashboard metrics
  const activeBatches = medicines.filter(
    (medicine) => medicine.status === "Active"
  ).length;

  const metrics = [
    {
      title: "Registered Batches",
      value: loading ? "..." : error ? "--" : medicines.length,
      description: "Total medicine records",
      icon: Boxes,
    },
    {
      title: "Active Batches",
      value: loading ? "..." : error ? "--" : activeBatches,
      description: "Currently active records",
      icon: PackageCheck,
    },
    {
      title: "Safety Alerts",
      value: "--",
      description: "Intelligence module pending",
      icon: CircleAlert,
    },
    {
      title: "Supply Movements",
      value: "--",
      description: "Tracking module pending",
      icon: Truck,
    },
  ];


  return (
    <div className="app-container">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <FlaskConical size={24} />
          </div>

          <div>
            <h2>PHARMATRACE-X</h2>
            <span>MEDICINE INTELLIGENCE</span>
          </div>
        </div>


        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <nav className="sidebar-nav">

            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`nav-item ${
                    activePage === item.name ? "active" : ""
                  }`}
                  onClick={() => setActivePage(item.name)}
                >
                  <Icon size={19} />

                  <span>{item.name}</span>

                  {activePage === item.name && (
                    <ChevronRight size={16} />
                  )}
                </button>
              );
            })}

          </nav>
        </div>


        <div className="sidebar-footer">
          <div className="system-status">
            <span className="status-dot"></span>
            SYSTEM OPERATIONAL
          </div>

          <p>PharmaTrace-X Prototype</p>
          <p>Version 1.0.0</p>
        </div>

      </aside>


      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* TOPBAR */}

        <header className="topbar">

          <div className="breadcrumb">
            <span>NETWORK</span>
            <span>/</span>
            <strong>{activePage.toUpperCase()}</strong>
          </div>

          <div className="topbar-right">

            <span className="environment">
              <span className="environment-dot"></span>
              DEVELOPMENT ENVIRONMENT
            </span>

            <Bell size={20} />

            <div className="profile-avatar">
              AG
            </div>

          </div>

        </header>


        {/* PAGE CONTENT */}

        <section className="page-content">


          {/* MEDICINE REGISTRY */}

          {activePage === "Medicine Registry" ? (
  <MedicineRegistry />
) : activePage === "Supply Chain" ? (
  <SupplyChain />
) : activePage === "Overview" ? (
            <>

              {/* OVERVIEW HEADER */}

              <div className="welcome-section">

                <div>
                  <p className="eyebrow">
                    PHARMACEUTICAL SUPPLY NETWORK
                  </p>

                  <h1>Medicine Intelligence Overview</h1>

                  <p>
                    Monitor medicine identities, inventory and
                    pharmaceutical supply operations.
                  </p>
                </div>

              </div>


              {/* METRIC CARDS */}

              <div className="metrics-grid">

                {metrics.map((metric) => {
                  const Icon = metric.icon;

                  return (
                    <div className="metric-card" key={metric.title}>

                      <div className="metric-top">

                        <div className="metric-icon">
                          <Icon size={21} />
                        </div>

                        <ArrowUpRight size={18} />

                      </div>

                      <h2>{metric.value}</h2>

                      <p className="metric-title">
                        {metric.title}
                      </p>

                      <span className="metric-description">
                        {metric.description}
                      </span>

                    </div>
                  );
                })}

              </div>


              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}


              {/* MAIN DASHBOARD GRID */}

              <div className="dashboard-grid">

                {/* RECENT MEDICINE RECORDS */}

                <div className="dashboard-panel">

                  <div className="panel-header">

                    <div>
                      <p className="eyebrow">
                        MEDICINE INVENTORY
                      </p>

                      <h2>Recently Registered Batches</h2>
                    </div>

                    <button
                      className="text-button"
                      onClick={() => setActivePage("Medicine Registry")}
                    >
                      View All <ChevronRight size={16} />
                    </button>

                  </div>


                  {loading ? (

                    <p>Loading medicine records...</p>

                  ) : medicines.length === 0 ? (

                    <p>No medicine batches registered yet.</p>

                  ) : (

                    <div className="recent-batches">

                      {medicines.slice(0, 5).map((medicine) => (

                        <div
                          className="batch-row"
                          key={medicine.id}
                        >

                          <div className="batch-icon">
                            <FlaskConical size={19} />
                          </div>

                          <div className="batch-details">

                            <strong>
                              {medicine.medicine_name}
                            </strong>

                            <span>
                              {medicine.batch_code}
                            </span>

                          </div>

                          <span
                            className={`status-badge ${medicine.status.toLowerCase()}`}
                          >
                            {medicine.status}
                          </span>

                        </div>

                      ))}

                    </div>

                  )}

                </div>


                {/* SYSTEM MODULES */}

                <div className="dashboard-panel">

                  <div className="panel-header">

                    <div>
                      <p className="eyebrow">
                        PLATFORM MODULES
                      </p>

                      <h2>Intelligence Network</h2>
                    </div>

                    <Activity size={20} />

                  </div>


                  <div className="module-list">

                    <div className="module-item">
                      <div className="module-icon">
                        <ClipboardList size={20} />
                      </div>

                      <div>
                        <strong>Medicine Registry</strong>
                        <span>Batch identity management</span>
                      </div>

                      <span className="module-status live">
                        LIVE
                      </span>
                    </div>


                    <div className="module-item">
                      <div className="module-icon">
                        <ScanLine size={20} />
                      </div>

                      <div>
                        <strong>Batch Verification</strong>
                        <span>QR-based batch lookup</span>
                      </div>

                      <span className="module-status live">
                        LIVE
                      </span>
                    </div>


                    <div className="module-item">
                      <div className="module-icon">
                        <MapPin size={20} />
                      </div>

                      <div>
                        <strong>Supply Chain</strong>
                        <span>Medicine movement tracking</span>
                      </div>

                      <span className="module-status pending">
                        PENDING
                      </span>
                    </div>


                    <div className="module-item">
                      <div className="module-icon">
                        <ShieldCheck size={20} />
                      </div>

                      <div>
                        <strong>Safety Intelligence</strong>
                        <span>Risk and anomaly detection</span>
                      </div>

                      <span className="module-status pending">
                        PENDING
                      </span>
                    </div>

                  </div>

                </div>

              </div>


              {/* BOTTOM INFORMATION */}

              <div className="bottom-panel">

                <div className="bottom-panel-icon">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <h3>Medicine Trust & Traceability</h3>

                  <p>
                    PharmaTrace-X aims to create a transparent
                    pharmaceutical supply network through batch
                    identification, verification and safety monitoring.
                  </p>
                </div>

              </div>

            </>

          ) : (

            /* OTHER MODULES */

            <div className="trace-section">

              <p className="eyebrow">
                PHARMACEUTICAL INTELLIGENCE
              </p>

              <h1>{activePage}</h1>

              <p>
                This module is currently under development.
              </p>

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default App;