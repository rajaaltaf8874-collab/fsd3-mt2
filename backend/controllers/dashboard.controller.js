const Item = require("../models/Item");

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalItems = await Item.countDocuments();
    const lostItems = await Item.countDocuments({ reportType: "Lost" });
    const foundItems = await Item.countDocuments({ reportType: "Found" });
    const openItems = await Item.countDocuments({ status: "Open" });
    const returnedItems = await Item.countDocuments({ status: "Returned" });

    res.status(200).json({
      success: true,
      data: {
        totalItems,
        lostItems,
        foundItems,
        openItems,
        returnedItems,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };
