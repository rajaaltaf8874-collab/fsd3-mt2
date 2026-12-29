const API_URL = "http://localhost:5000/api/dashboard";

// Get dashboard statistics
export const getDashboardStats = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};
