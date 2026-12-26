import { useEffect, useState } from "react";
import { getAllMedicines } from "../services/medicineService";
import { getLocationInventory } from "../services/inventoryService";

function Inventory() {
  const [medicines, setMedicines] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [inventory, setInventory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    try {
      const response = await getAllMedicines();
      setMedicines(response.medicines || []);

      if (response.medicines?.length > 0) {
        setSelectedBatch(String(response.medicines[0].id));
      }
    } catch (err) {
      setError("Unable to load medicine batches.");
    }
  };

  useEffect(() => {
    if (selectedBatch) {
      loadInventory(selectedBatch);
    }
  }, [selectedBatch]);

  const loadInventory = async (batchId) => {
    try {
      setLoading(true);
      setError("");

      const response = await getLocationInventory(batchId);
      setInventory(response);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to load inventory."
      );
      setInventory(null);
    } finally {
      setLoading(false);
    }
  };

  const totalAvailable =
    inventory?.locations?.reduce(
      (sum, item) => sum + item.available_quantity,
      0
    ) || 0;

  return (
    <div className="inventory-page">

      <div className="inventory-header">
        <div>
          <h2>Location-wise Inventory</h2>
          <p>Monitor medicine stock across the supply chain.</p>
        </div>
      </div>

      <div className="inventory-filter">
        <label>Select Medicine Batch</label>

        <select
          value={selectedBatch}
          onChange={(e) => setSelectedBatch(e.target.value)}
        >
          {medicines.map((medicine) => (
            <option key={medicine.id} value={medicine.id}>
              {medicine.batch_code} - {medicine.medicine_name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading inventory...</p>}

      {error && <p className="inventory-error">{error}</p>}

      {inventory && !loading && (
        <>
          <div className="inventory-summary">
            <div className="inventory-summary-card">
              <span>Medicine</span>
              <h3>{inventory.medicine_name}</h3>
            </div>

            <div className="inventory-summary-card">
              <span>Batch Code</span>
              <h3>{inventory.batch_code}</h3>
            </div>

            <div className="inventory-summary-card">
              <span>Total Registered Quantity</span>
              <h3>{inventory.total_quantity}</h3>
            </div>

            <div className="inventory-summary-card">
              <span>Quantity Accounted For</span>
              <h3>{totalAvailable}</h3>
            </div>
          </div>

          <div className="inventory-table-container">
            <h3>Stock Distribution</h3>

            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Location</th>
                  <th>Available Quantity</th>
                  <th>Stock Status</th>
                </tr>
              </thead>

              <tbody>
                {inventory.locations.map((item, index) => (
                  <tr key={index}>
                    <td>{item.location}</td>

                    <td>{item.available_quantity}</td>

                    <td>
                      <span
                        className={
                          item.available_quantity > 0
                            ? "stock-available"
                            : "stock-empty"
                        }
                      >
                        {item.available_quantity > 0
                          ? "Available"
                          : "No Stock"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

    </div>
  );
}

export default Inventory;