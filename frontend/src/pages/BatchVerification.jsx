import { useEffect, useState } from "react";
import { getMedicineById } from "../services/medicineService";

function BatchVerification({ batchId }) {
  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const verifyBatch = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMedicineById(batchId);
        setMedicine(data);
      } catch (err) {
        setError(
          err.response?.status === 404
            ? "Batch not found. This batch ID does not exist."
            : "Unable to verify this batch. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (batchId) {
      verifyBatch();
    }
  }, [batchId]);
  const isExpired =
  medicine &&
  new Date(medicine.expiry_date) < new Date(
    new Date().toISOString().split("T")[0]
  );

const verificationStatus = isExpired
  ? "Expired"
  : medicine?.status;

  if (loading) {
    return <section className="verification-page">Verifying medicine batch...</section>;
  }

  if (error) {
    return (
      <section className="verification-page">
        <h1>Batch Verification Failed</h1>
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section className="verification-page">
      <p className="eyebrow">DIGITAL MEDICINE PASSPORT</p>

      <h1>Batch Verification</h1>

      <div className="verification-card">
        <h2>{medicine.medicine_name}</h2>

        <p><strong>Batch Code:</strong> {medicine.batch_code}</p>
        <p><strong>Manufacturer:</strong> {medicine.manufacturer}</p>
        <p><strong>Manufacturing Date:</strong> {medicine.manufacturing_date}</p>
        <p><strong>Expiry Date:</strong> {medicine.expiry_date}</p>
        <p><strong>Quantity:</strong> {medicine.quantity}</p>
       <p>
  <strong>Verification Status:</strong>{" "}
  <span className={`verification-status ${verificationStatus.toLowerCase()}`}>
    {verificationStatus}
  </span>
</p>
{verificationStatus === "Active" ? (
  <div className="verification-notice">
    This batch is marked Active in the database and its expiry date
    has not passed. Physical authenticity has not been independently verified.
  </div>
) : (
  <div className="verification-warning">
    WARNING: This batch is {verificationStatus.toLowerCase()}.
    Do not treat it as a verified safe batch.
  </div>
)}

        <div className="verification-notice">
          Batch record retrieved from the PharmaTrace-X database.
          This confirms the database record, not the physical authenticity
          of the medicine.
        </div>
      </div>
    </section>
  );
}

export default BatchVerification;