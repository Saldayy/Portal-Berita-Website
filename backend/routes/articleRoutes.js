const express = require("express")
const router = express.Router()
const controller = require("../controllers/articleController")

router.get("/", controller.getAll)
router.get("/most-read", controller.getMostRead)
router.get("/bola", controller.getBolaArticles)
router.get("/category/:category", controller.getByCategory)
router.get("/search", controller.searchArticles)
router.get("/:id", controller.getById)
router.post("/", controller.create)
router.put("/:id", controller.update)
router.delete("/:id", controller.delete)

module.exports = router
