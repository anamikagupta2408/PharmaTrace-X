import { useEffect, useState } from "react";
import {
  recordMovement,
  getMovementHistory
} from "../services/movementService";
import { getAllMedicines } from "../services/medicineService";

import {
  Truck,
  MapPin,
  Package,
  ArrowRight,
  RefreshCw
} from "lucide-react";

function SupplyChain() {
  const [medicines, setMedicines] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [movements, setMovements] = useState([]);

  const [formData, setFormData] = useState({
    from_location: "",
    to_location: "",
    sender_organization: "",
    receiver_organization: "",
    quantity: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch medicine batches
  const fetchMedicines = async () => {
    try {
      const data = await getAllMedicines();
      setMedicines(data.medicines || []);
    } catch {
      setError("Unable to fetch medicine batches.");
    }
  };

  // Fetch movement history
  const fetchHistory = async (batchId) => {
    try {
      const data = await getMovementHistory(batchId);
      setMovements(data);
    } catch {
      setMovements([]);
      setError("Unable to fetch movement history.");
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  useEffect(() => {
    if (selectedBatch) {
      fetchHistory(selectedBatch);
    } else {
      setMovements([]);
    }
  }, [selectedBatch]);

  // Handle form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit movement
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      await recordMovement({
        batch_id: Number(selectedBatch),
        ...formData,
        quantity: Number(formData.quantity)
      });

      setMessage("Medicine movement recorded successfully!");

      setFormData({
        from_location: "",
        to_location: "",
        sender_organization: "",
        receiver_organization: "",
        quantity: ""
      });

      await fetchHistory(selectedBatch);

    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to record medicine movement."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="supply-chain-page">

      <div className="welcome-section">
        <p className="eyebrow">PHARMACEUTICAL LOGISTICS</p>
        <h1>Supply Chain Tracking</h1>
        <p>
          Monitor medicine batch movements across the pharmaceutical
          distribution network.
        </p>
      </div>

      {/* Movement Form */}
      <div className="dashboard-panel movement-form-panel">

        <div className="panel-header">
          <div>
            <p className="eyebrow">NEW TRANSACTION</p>
            <h2>Record Medicine Movement</h2>
          </div>
          <Truck size={23} />
        </div>

        <form onSubmit={handleSubmit}>

          <label>Select Medicine Batch</label>

          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            required
          >
            <option value="">Select a batch</option>

            {medicines.map((medicine) => (
              <option key={medicine.id} value={medicine.id}>
                {medicine.batch_code} — {medicine.medicine_name}
              </option>
            ))}
          </select>

          <div className="movement-form-grid">

            <div>
              <label>From Location</label>
              <input
                name="from_location"
                value={formData.from_location}
                onChange={handleChange}
                placeholder="Manufacturing Unit"
                required
              />
            </div>

            <div>
              <label>To Location</label>
              <input
                name="to_location"
                value={formData.to_location}
                onChange={handleChange}
                placeholder="Distribution Centre"
                required
              />
            </div>

            <div>
              <label>Sender Organization</label>
              <input
                name="sender_organization"
                value={formData.sender_organization}
                onChange={handleChange}
                placeholder="ABC Pharma"
                required
              />
            </div>

            <div>
              <label>Receiver Organization</label>
              <input
                name="receiver_organization"
                value={formData.receiver_organization}
                onChange={handleChange}
                placeholder="XYZ Distributors"
                required
              />
            </div>

            <div>
              <label>Quantity Transferred</label>
              <input
                type="number"
                min="1"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="register-button"
            disabled={loading || !selectedBatch}
          >
            {loading ? "Recording..." : "Record Movement"}
            <ArrowRight size={17} />
          </button>

        </form>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

      </div>

      {/* Movement History */}
      <div className="dashboard-panel movement-history-panel">

        <div className="panel-header">
          <div>
            <p className="eyebrow">BATCH JOURNEY</p>
            <h2>Movement History</h2>
          </div>

          <button
            className="text-button"
            onClick={() => selectedBatch && fetchHistory(selectedBatch)}
            disabled={!selectedBatch}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {!selectedBatch ? (
          <p>Select a medicine batch to view its journey.</p>
        ) : movements.length === 0 ? (
          <p>No movement records found for this batch.</p>
        ) : (

          <div className="movement-timeline">

            {movements.map((movement) => (

              <div className="movement-record" key={movement.id}>

                <div className="movement-record-icon">
                  <Package size={20} />
                </div>

                <div className="movement-record-details">

                  <strong>
                    {movement.sender_organization}
                    {" → "}
                    {movement.receiver_organization}
                  </strong>

                  <p>
                    <MapPin size={14} />
                    {movement.from_location}
                    {" → "}
                    {movement.to_location}
                  </p>

                  <span>
                    Quantity: {movement.quantity}
                  </span>

                  <span>
                    {new Date(movement.moved_at).toLocaleString()}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default SupplyChain;