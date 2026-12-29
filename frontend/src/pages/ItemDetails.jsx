import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getItemById, updateItem, deleteItem } from "../services/item.service";
import StatusBadge from "../components/StatusBadge";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const result = await getItemById(id);

        if (result.success) {
          setItem(result.data);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchItem();
  }, [id]);

  const handleStatusChange = async (status) => {
    try {
      const result = await updateItem(id, { status });

      if (result.success) {
        setItem(result.data);
        alert("Status updated successfully!");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?",
    );

    if (!confirmDelete) return;

    try {
      const result = await deleteItem(id);

      if (result.success) {
        alert("Item deleted successfully!");
        navigate("/browse");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  if (!item) {
    return <p>Loading item details...</p>;
  }

  return (
    <div className="page">
      <h1>Item Details</h1>

      <div className="item-card">
        <h2>{item.itemName}</h2>

        <p>Description: {item.description}</p>
        <p>Report Type: {item.reportType}</p>
        <p>Category: {item.category}</p>
        <p>Location: {item.location}</p>
        <p>Report Date: {new Date(item.reportDate).toLocaleDateString()}</p>
        <p>Student Name: {item.studentName}</p>
        <p>Roll Number: {item.rollNumber}</p>
        <p>Contact Email: {item.contactEmail}</p>

        <p>
          Status: <StatusBadge status={item.status} />
        </p>

        <h3>Update Status</h3>

        <button onClick={() => handleStatusChange("Claimed")}>
          Mark as Claimed
        </button>

        <button onClick={() => handleStatusChange("Returned")}>
          Mark as Returned
        </button>

        <button onClick={handleDelete}>Delete Item</button>
      </div>

      <footer>ALTAF RAJA | 2500320100155</footer>
    </div>
  );
}

export default ItemDetails;
