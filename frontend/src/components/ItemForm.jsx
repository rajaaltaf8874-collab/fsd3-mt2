
import { useState } from "react";

function ItemForm({ onSubmit }) {
    const [formData, setFormData] = useState({
        itemName: "",
        description: "",
        reportType: "Lost",
        category: "Electronics",
        location: "",
        reportDate: "",
        studentName: "",
        rollNumber: "",
        contactEmail: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="item-form">

            <label>Item Name</label>
            <input
                type="text"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                required
            />

            <label>Description</label>
            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
            />

            <label>Report Type</label>
            <select
                name="reportType"
                value={formData.reportType}
                onChange={handleChange}
            >
                <option value="Lost">Lost</option>
                <option value="Found">Found</option>
            </select>

            <label>Category</label>
            <select
                name="category"
                value={formData.category}
                onChange={handleChange}
            >
                <option>Electronics</option>
                <option>ID Card</option>
                <option>Books</option>
                <option>Bags</option>
                <option>Accessories</option>
                <option>Other</option>
            </select>

            <label>Location</label>
            <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
            />

            <label>Report Date</label>
            <input
                type="date"
                name="reportDate"
                value={formData.reportDate}
                onChange={handleChange}
                required
            />

            <label>Student Name</label>
            <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                required
            />

            <label>Roll Number</label>
            <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                required
            />

            <label>Contact Email</label>
            <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                required
            />

            <button type="submit">Submit Report</button>

        </form>
    );
}

export default ItemForm;
