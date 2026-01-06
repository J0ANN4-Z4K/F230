const express = require('express');
const router = express.Router();
const shopController = require('../controllers/shopControllers');
const storage = require('../models/storage');

router.get('/', shopController.index); // strona główna - działa
router.post("/favorites/add", shopController.addToFavorites);
router.post("/favorites/remove", shopController.removeFromFavorites);

router.post("/read/add", shopController.addToRead);
router.post("/read/remove", shopController.removeFromRead);

router.get("/showFavorites", shopController.showFavorites);
router.get("/editFavorites", shopController.editFavorites);

router.get("/showRead", shopController.showRead);
router.get("/editRead", shopController.editRead);

router.post("/comments/add", shopController.addComment);
router.post("/comments/edit", shopController.editComment);
router.post("/comments/delete", shopController.deleteComment);



module.exports = router;