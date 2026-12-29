const API_URL = "https://campus-lost-found-backend-hte8.onrender.com/api/items";

// Get all items
export const getAllItems = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};

// Get item by ID
export const getItemById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  return await response.json();
};

// Create new item
export const createItem = async (itemData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(itemData),
  });

  return await response.json();
};

// Update item
export const updateItem = async (id, itemData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(itemData),
  });

  return await response.json();
};

// Delete item
export const deleteItem = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return await response.json();
};
