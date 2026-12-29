import { Link } from "react-router-dom";

function ItemList({ items }) {
  if (!items || items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <div className="item-list">
      {items.map((item) => (
        <div className="item-card" key={item._id}>
          <h3>{item.itemName}</h3>

          <p>{item.description}</p>
          <p>Type: {item.reportType}</p>
          <p>Category: {item.category}</p>
          <p>Location: {item.location}</p>
          <p>Status: {item.status}</p>

          <Link to={`/items/${item._id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default ItemList;
