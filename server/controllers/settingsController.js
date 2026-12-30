
const Settings = require("../models/Settings");

const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch settings",
      error: error.message,
    });
  }
};

const updateSettings = async (req, res) => {
  try {
    const { storeName, email, currency, lowStockLimit } = req.body;

    if (!storeName || !email || !currency || lowStockLimit === undefined) {
      return res.status(400).json({
        success: false,
        message: "All settings fields are required",
      });
    }

    if (!Number.isInteger(Number(lowStockLimit)) || Number(lowStockLimit) < 0) {
      return res.status(400).json({
        success: false,
        message: "Low stock limit must be a non-negative integer",
      });
    }

    const settings = await Settings.findOneAndUpdate(
      {},
      { storeName, email, currency, lowStockLimit: Number(lowStockLimit) },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Settings updated successfully",
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update settings",
      error: error.message,
    });
  }
};

module.exports = { getSettings, updateSettings };
