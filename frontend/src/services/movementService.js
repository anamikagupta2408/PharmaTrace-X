import API from "./api";

// Record a new medicine movement
export const recordMovement = async (movementData) => {
  const response = await API.post(
    "/api/movements/",
    movementData
  );

  return response.data;
};

// Get complete movement history
export const getMovementHistory = async (batchId) => {
  const response = await API.get(
    `/api/movements/${batchId}`
  );

  return response.data;
};