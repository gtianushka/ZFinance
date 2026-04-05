const Record = require('../models/Record');

exports.createRecord = async (req, res) => {
  try {
    const newRecord = new Record(req.body);
    await newRecord.save();
    res.status(201).json({ message: 'Record created!', data: newRecord });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllRecords = async (req, res) => {
  try {
    const records = await Record.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};