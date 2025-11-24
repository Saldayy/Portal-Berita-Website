const Category = require("../models/categoryModel");

exports.getAll = (req, res) => {
  Category.getAllCategories((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  Category.createCategory(req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId, ...req.body });
  });
};

exports.update = (req, res) => {
  Category.updateCategory(req.params.id, req.body, (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Updated successfully" });
  });
};

exports.delete = (req, res) => {
  Category.deleteCategory(req.params.id, (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Deleted successfully" });
  });
};
