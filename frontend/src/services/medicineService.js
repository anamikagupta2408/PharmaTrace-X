import API from "./api";

// Fetch all registered medicines
export const getAllMedicines = async () => {
  const response = await API.get("/api/medicines/");
  return response.data;
};

// Fetch a particular medicine
export const getMedicineById = async (batchId) => {
  const response = await API.get(`/api/medicines/${batchId}`);
  return response.data;
};

// Register a new medicine
export const registerMedicine = async (medicineData) => {
  const response = await API.post(
    "/api/medicines/register",
    medicineData
  );
  return response.data;
};

// Update medicine status
export const updateMedicineStatus = async (batchId, status) => {
  const response = await API.patch(
    `/api/medicines/${batchId}/status`,
    { status }
  );
  return response.data;
};