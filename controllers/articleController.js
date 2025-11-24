const Article = require("../models/articleModel");

exports.getAll = (req, res) => {
  Article.getAllArticles((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.getById = (req, res) => {
  Article.getArticleById(req.params.id, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results[0]);
  });
};

exports.create = (req, res) => {
  Article.createArticle(req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId, ...req.body });
  });
};

exports.update = (req, res) => {
  Article.updateArticle(req.params.id, req.body, (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Updated successfully" });
  });
};

exports.delete = (req, res) => {
  Article.deleteArticle(req.params.id, (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Deleted successfully" });
  });
};
