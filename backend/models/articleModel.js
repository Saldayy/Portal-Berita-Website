const db = require("./db")

exports.getAllArticles = (cb) => {
  db.query("SELECT * FROM articles ORDER BY created_at DESC", cb)
}

exports.getArticleById = (id, cb) => {
  db.query(
    `SELECT a.*, c.name as category FROM articles a
     LEFT JOIN categories c ON a.category_id = c.id
     WHERE a.id = ?`,
    [id],
    cb
  )
}

exports.incrementViews = (id, cb) => {
  db.query("UPDATE articles SET views = views + 1 WHERE id = ?", [id], cb)
}

exports.getTopMostRead = (limit = 10, cb) => {
  db.query("SELECT * FROM articles ORDER BY views DESC LIMIT ?", [limit], cb)
}

exports.createArticle = (data, cb) => {
  console.log("🔍 Data yang diterima di model:", data)
  db.query("INSERT INTO articles SET ?", [data], cb)
}

exports.updateArticle = (id, data, cb) => {
  db.query("UPDATE articles SET ? WHERE id = ?", [data, id], cb)
}

exports.deleteArticle = (id, cb) => {
  db.query("DELETE FROM articles WHERE id = ?", [id], cb)
}

exports.getArticlesByCategoryBola = (cb) => {
  db.query(
    `
    SELECT a.* FROM articles a
    JOIN categories c ON a.category_id = c.id
    WHERE c.name = 'Bola'
    ORDER BY a.created_at DESC
    LIMIT 8
  `,
    cb
  )
}

exports.getArticlesByCategory = (category, cb) => {
  db.query(
    `
    SELECT a.* FROM articles a
    JOIN categories c ON a.category_id = c.id
    WHERE c.name = ?
    ORDER BY a.created_at DESC
    `,
    [category],
    cb
  )
}

exports.searchArticles = (keyword, cb) => {
  db.query(
    `SELECT *,
     MATCH(title, content) AGAINST(?) AS relevance 
    FROM articles 
    WHERE MATCH(title, content) AGAINST(?) 
    ORDER BY relevance DESC`,
    [`%${keyword}%`, `%${keyword}%`],
    cb
  )
}
