const API_URL =
  "https://campus-lost-found-backend-hte8.onrender.com/api/dashboard";

// Get dashboard statistics
export const getDashboardStats = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};
