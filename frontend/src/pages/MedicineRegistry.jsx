import { useEffect, useState } from "react";
import {
  getAllMedicines,
  registerMedicine,
} from "../services/medicineService";
import { QRCodeSVG } from "qrcode.react";

function MedicineRegistry() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const [formData, setFormData] = useState({
    batch_code: "",
    medicine_name: "",
    manufacturer: "",
    manufacturing_date: "",
    expiry_date: "",
    quantity: "",
    status: "Active",
  });

  const fetchMedicines = async () => {
    try {
      const data = await getAllMedicines();
      setMedicines(data.medicines);
    } catch (err) {
      setError("Unable to load medicine records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      const data = {
        ...formData,
        quantity: Number(formData.quantity),
      };

      await registerMedicine(data);

      setMessage("Medicine batch registered successfully!");

      setFormData({
        batch_code: "",
        medicine_name: "",
        manufacturer: "",
        manufacturing_date: "",
        expiry_date: "",
        quantity: "",
        status: "Active",
      });

      setShowForm(false);
      await fetchMedicines();
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to register medicine."
      );
    }
  };

  return (
    <section className="registry-page">

      <div className="registry-header">
        <div>
          <p className="eyebrow">PHARMACEUTICAL INVENTORY</p>
          <h1>Medicine Registry</h1>
          <p>Register and manage medicine batch identities.</p>
        </div>

        <button
          className="register-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "+ Register New Batch"}
        </button>
      </div>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form className="medicine-form" onSubmit={handleSubmit}>
          <h2>New Medicine Registration</h2>

          <div className="form-grid">
            <input
              name="batch_code"
              placeholder="Batch Code"
              value={formData.batch_code}
              onChange={handleChange}
              required
            />

            <input
              name="medicine_name"
              placeholder="Medicine Name"
              value={formData.medicine_name}
              onChange={handleChange}
              required
            />

            <input
              name="manufacturer"
              placeholder="Manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              required
            />

            <label>
              Manufacturing Date
              <input
                type="date"
                name="manufacturing_date"
                value={formData.manufacturing_date}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Expiry Date
              <input
                type="date"
                name="expiry_date"
                value={formData.expiry_date}
                onChange={handleChange}
                required
              />
            </label>

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-button">
            Save Medicine Batch
          </button>
        </form>
      )}

      <div className="registry-table-container">
        <div className="table-heading">
          <h2>Registered Medicine Batches</h2>
          <span>{medicines.length} Total Records</span>
        </div>

        {loading ? (
          <p>Loading medicine records...</p>
        ) : (
          <table className="registry-table">
            <thead>
                
              <tr>
                <th>Batch Code</th>
                <th>Medicine</th>
                <th>Manufacturer</th>
                <th>Quantity</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {medicines.map((medicine) => (
                <tr key={medicine.id}>
                  <td>{medicine.batch_code}</td>
                  <td>{medicine.medicine_name}</td>
                  <td>{medicine.manufacturer}</td>
                  <td>{medicine.quantity}</td>
                  <td>{medicine.expiry_date}</td>
                  <td>
                    <span className={`status-badge ${medicine.status.toLowerCase()}`}>
                      {medicine.status}
                    </span>
                  </td>
                  <td>
  <button
    className="qr-button"
    onClick={() => setSelectedMedicine(medicine)}
  >
    View QR
  </button>
</td>
                </tr>
              ))}

              {medicines.length === 0 && (
                <tr>
                  <td colSpan="6">No medicine batches registered yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      {selectedMedicine && (
  <div className="qr-modal-overlay">
    <div className="qr-modal">
      <button
        className="qr-close"
        onClick={() => setSelectedMedicine(null)}
      >
        ×
      </button>

      <p className="eyebrow">DIGITAL MEDICINE PASSPORT</p>

      <h2>{selectedMedicine.medicine_name}</h2>

      <p>Batch Code: {selectedMedicine.batch_code}</p>

      <QRCodeSVG
  value={`${window.location.origin}/?verify=${selectedMedicine.id}`}
  size={220}
  level="H"
  includeMargin={true}
/>

      <p className="qr-note">
        Scan this code to access the batch identity information.
      </p>
    </div>
  </div>
)}

    </section>
  );
}

export default MedicineRegistry;
