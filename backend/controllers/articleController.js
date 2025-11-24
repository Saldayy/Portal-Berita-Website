const Article = require("../models/articleModel")

exports.getAll = (req, res) => {
  Article.getAllArticles((err, results) => {
    if (err) return res.status(500).send(err)
    res.json(results)
  })
}

exports.getById = (req, res) => {
  Article.incrementViews(req.params.id, (err) => {
    if (err) console.error("Gagal increment views:", err)
    // Tetap lanjut ambil artikel meski increment gagal
    Article.getArticleById(req.params.id, (err, results) => {
      if (err) return res.status(500).send(err)
      if (!results.length)
        return res.status(404).json({ message: "Article not found" })
      res.json(results[0])
    })
  })
}

exports.getMostRead = (req, res) => {
  Article.getTopMostRead(10, (err, results) => {
    if (err) return res.status(500).send(err)
    res.json(results)
  })
}

exports.getBolaArticles = (req, res) => {
  Article.getArticlesByCategoryBola((err, results) => {
    if (err) return res.status(500).send(err)
    res.json(results)
  })
}

exports.getByCategory = (req, res) => {
  const { category } = req.params
  Article.getArticlesByCategory(category, (err, results) => {
    if (err) return res.status(500).send(err)
    res.json(results)
  })
}

exports.searchArticles = (req, res) => {
  const { q } = req.query
  if (!q)
    return res.status(400).json({ message: "Query pencarian (q) wajib diisi" })
  Article.searchArticles(q, (err, results) => {
    if (err) return res.status(500).send(err)
    res.json(results)
  })
}

exports.create = (req, res) => {
  console.log("📩 Data diterima di controller (create):", req.body)

  const { title, content, category_id, image } = req.body

  // Validasi sederhana
  if (!title || !content || !category_id || !image) {
    return res.status(400).json({ message: "Semua field harus diisi!" })
  }

  Article.createArticle(req.body, (err, result) => {
    if (err) {
      console.error("❌ Gagal insert ke DB:", err)
      return res
        .status(500)
        .send({ message: "Gagal menyimpan artikel", error: err })
    }

    console.log("✅ Artikel berhasil disimpan:", result)
    res.status(201).json({ id: result.insertId, ...req.body })
  })
}

exports.update = (req, res) => {
  Article.updateArticle(req.params.id, req.body, (err) => {
    if (err) return res.status(500).send(err)
    res.json({ message: "Updated successfully" })
  })
}

exports.delete = (req, res) => {
  Article.deleteArticle(req.params.id, (err) => {
    if (err) return res.status(500).send(err)
    res.json({ message: "Deleted successfully" })
  })
}
