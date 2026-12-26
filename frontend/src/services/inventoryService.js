import API from "./api";

export const getLocationInventory = async (batchId) => {
  const response = await API.get(`/api/inventory/${batchId}`);
  return response.data;
};