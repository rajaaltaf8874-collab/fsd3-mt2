import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

function ReportItem() {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      const result = await createItem(formData);

      if (result.success) {
        alert("Item reported successfully!");
        navigate("/browse");
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Error reporting item: " + error.message);
    }
  };

  return (
    <div className="page">
      <h1>Report Lost or Found Item</h1>

      <ItemForm onSubmit={handleSubmit} />

      <footer>ALTAF RAJA | 2500320100155</footer>
    </div>
  );
}

export default ReportItem;
