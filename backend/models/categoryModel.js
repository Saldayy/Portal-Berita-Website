const db = require("./db");

exports.getAllCategories = (cb) => {
  db.query("SELECT * FROM categories", cb);
};

exports.createCategory = (data, cb) => {
  db.query("INSERT INTO categories SET ?", [data], cb);
};

exports.updateCategory = (id, data, cb) => {
  db.query("UPDATE categories SET ? WHERE id = ?", [data, id], cb);
};

exports.deleteCategory = (id, cb) => {
  db.query("DELETE FROM categories WHERE id = ?", [id], cb);
};
