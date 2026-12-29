import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { getAllItems } from "../services/item.service";

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const result = await getAllItems();

        if (result.success) {
          setItems(result.data);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchItems();
  }, []);

  const filteredItems = items.filter((item) => {
    return (
      item.itemName.toLowerCase().includes(search.toLowerCase()) &&
      (reportType === "" || item.reportType === reportType) &&
      (category === "" || item.category === category)
    );
  });

  return (
    <div className="page">
      <h1>Browse Lost and Found Items</h1>

      <input
        type="text"
        placeholder="Search item by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={reportType}
        onChange={(e) => setReportType(e.target.value)}
      >
        <option value="">All Types</option>
        <option value="Lost">Lost</option>
        <option value="Found">Found</option>
      </select>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="ID Card">ID Card</option>
        <option value="Books">Books</option>
        <option value="Bags">Bags</option>
        <option value="Accessories">Accessories</option>
        <option value="Other">Other</option>
      </select>

      <ItemList items={filteredItems} />

      <footer>ALTAF RAJA | 2500320100155</footer>
    </div>
  );
}

export default BrowseItems;
